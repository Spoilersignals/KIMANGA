import { Response } from 'express';
import prisma from '../config/database';
import { AuthRequest, CreateOrderDto } from '../types';
import { sendOrderConfirmation } from '../utils/email.util';

const calculatePrice = (
  basePrice: number,
  quantity: number,
  brandingMethod: string
): number => {
  const methodPricing: Record<string, number> = {
    SCREEN_PRINTING: 5,
    DIRECT_TO_GARMENT: 7,
    DYE_SUBLIMATION: 8,
    HEAT_PRESS: 4,
    VINYL_CUTTING: 6,
    DIGITAL_EMBROIDERY: 10,
  };

  const brandingCost = methodPricing[brandingMethod] || 5;
  const totalPerUnit = basePrice + brandingCost;
  const bulkDiscount = quantity >= 50 ? 0.15 : quantity >= 20 ? 0.1 : quantity >= 10 ? 0.05 : 0;

  return totalPerUnit * quantity * (1 - bulkDiscount);
};

export const getOrders = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user!.id },
      include: {
        design: {
          include: { garment: true },
        },
        garment: true,
        payment: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return res.json({ orders });
  } catch (error) {
    console.error('Get orders error:', error);
    return res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

export const getOrderById = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const order = await prisma.order.findFirst({
      where: {
        id,
        userId: req.user!.id,
      },
      include: {
        design: { include: { garment: true } },
        garment: true,
        payment: true,
      },
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    return res.json({ order });
  } catch (error) {
    console.error('Get order error:', error);
    return res.status(500).json({ error: 'Failed to fetch order' });
  }
};

export const createOrder = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    if (req.user!.role !== 'CUSTOMER') {
      return res.status(403).json({ error: 'Only customers can place orders' });
    }

    const { designId, garmentId, quantity, sizeBreakdown, brandingMethod }: CreateOrderDto = req.body;

    const garment = await prisma.garment.findUnique({ where: { id: garmentId } });
    if (!garment) {
      return res.status(404).json({ error: 'Garment not found' });
    }

    const design = await prisma.design.findUnique({
      where: { id: designId },
      include: { template: { select: { artistId: true } } },
    });
    
    if (!design || design.userId !== req.user!.id) {
      return res.status(403).json({ error: 'Design not found or not owned by user' });
    }

    const totalPrice = calculatePrice(garment.basePrice, quantity, brandingMethod);

    const firstArtist = await prisma.artist.findFirst();

    const order = await prisma.order.create({
      data: {
        userId: req.user!.id,
        designId,
        garmentId,
        quantity,
        sizeBreakdown: JSON.stringify(sizeBreakdown),
        brandingMethod: brandingMethod as any,
        totalPrice,
        artistId: firstArtist?.id ?? null,
      },
      include: {
        design: { include: { garment: true } },
        garment: true,
      },
    });

    return res.status(201).json({ order });
  } catch (error) {
    console.error('Create order error:', error);
    return res.status(500).json({ error: 'Failed to create order' });
  }
};

export const approveOrder = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const { approved, revisionNotes } = req.body;

    const order = await prisma.order.findFirst({
      where: { id, userId: req.user!.id },
      include: { design: true },
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (approved) {
      if (order.paymentStatus !== 'COMPLETED') {
        return res.status(400).json({ error: 'Payment required before approval' });
      }

      await prisma.order.update({
        where: { id },
        data: {
          orderStatus: 'APPROVED',
          approvedAt: new Date(),
        },
      });

      await prisma.design.update({
        where: { id: order.designId },
        data: { isApproved: true },
      });
    } else {
      await prisma.design.update({
        where: { id: order.designId },
        data: {
          isApproved: false,
          revisionNotes,
        },
      });
    }

    const updatedOrder = await prisma.order.findUnique({
      where: { id },
      include: {
        design: { include: { garment: true } },
        garment: true,
      },
    });

    return res.json({ order: updatedOrder });
  } catch (error) {
    console.error('Approve order error:', error);
    return res.status(500).json({ error: 'Failed to approve order' });
  }
};

export const confirmPayment = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const { paymentMethod, transactionId, paymentDetails } = req.body;

    const order = await prisma.order.findFirst({
      where: { id, userId: req.user!.id },
      include: { user: true },
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.paymentStatus === 'COMPLETED') {
      return res.status(400).json({ error: 'Order already paid' });
    }

    await prisma.$transaction([
      prisma.payment.create({
        data: {
          orderId: order.id,
          amount: order.totalPrice,
          paymentMethod,
          transactionId,
          status: 'COMPLETED',
        },
      }),
      prisma.order.update({
        where: { id: order.id },
        data: {
          paymentStatus: 'COMPLETED',
          orderStatus: 'APPROVED',
          approvedAt: new Date(),
        },
      }),
    ]);

    await sendOrderConfirmation(order.user.email, order);

    return res.json({ success: true, message: 'Payment confirmed successfully' });
  } catch (error) {
    console.error('Confirm payment error:', error);
    return res.status(500).json({ error: 'Failed to confirm payment' });
  }
};

export const trackOrder = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const order = await prisma.order.findFirst({
      where: { id, userId: req.user!.id },
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const timeline = [
      { status: 'PENDING', date: order.createdAt, completed: true },
      { status: 'APPROVED', date: order.approvedAt, completed: !!order.approvedAt },
      { status: 'IN_PRODUCTION', date: null, completed: ['IN_PRODUCTION', 'SHIPPED', 'DELIVERED'].includes(order.orderStatus) },
      { status: 'SHIPPED', date: order.shippedAt, completed: ['SHIPPED', 'DELIVERED'].includes(order.orderStatus) },
      { status: 'DELIVERED', date: order.deliveredAt, completed: order.orderStatus === 'DELIVERED' },
    ];

    return res.json({
      order: {
        id: order.id,
        orderStatus: order.orderStatus,
        trackingNumber: order.trackingNumber,
      },
      timeline,
    });
  } catch (error) {
    console.error('Track order error:', error);
    return res.status(500).json({ error: 'Failed to track order' });
  }
};

import { Response } from 'express';
import prisma from '../config/database';
import { AuthRequest } from '../types';

export const getUsers = async (_req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { page = 1, limit = 20, role } = _req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where = role ? { role: role as any } : {};

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          phone: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: Number(limit),
      }),
      prisma.user.count({ where }),
    ]);

    return res.json({
      users,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    console.error('Get users error:', error);
    return res.status(500).json({ error: 'Failed to fetch users' });
  }
};

export const getAllOrders = async (_req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { page = 1, limit = 20, status } = _req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where = status ? { orderStatus: status as any } : {};

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: {
          user: { select: { name: true, email: true } },
          garment: { select: { name: true, type: true } },
          payment: true,
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: Number(limit),
      }),
      prisma.order.count({ where }),
    ]);

    return res.json({
      orders,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    return res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

export const updateOrderStatus = async (_req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { id } = _req.params;
    const { orderStatus, trackingNumber } = _req.body;

    const order = await prisma.order.update({
      where: { id },
      data: {
        orderStatus,
        ...(trackingNumber && { trackingNumber }),
        ...(orderStatus === 'SHIPPED' && { shippedAt: new Date() }),
        ...(orderStatus === 'DELIVERED' && { deliveredAt: new Date() }),
      },
      include: {
        user: true,
        garment: true,
      },
    });

    return res.json({ order });
  } catch (error) {
    console.error('Update order status error:', error);
    return res.status(500).json({ error: 'Failed to update order' });
  }
};

export const getReports = async (_req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const [
      totalUsers,
      totalOrders,
      totalRevenue,
      recentOrders,
      topGarments,
      artistPayouts,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.order.count(),
      prisma.payment.aggregate({
        where: { status: 'COMPLETED' },
        _sum: { amount: true },
      }),
      prisma.order.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          },
        },
      }),
      prisma.order.groupBy({
        by: ['garmentId'],
        _count: true,
        orderBy: { _count: { garmentId: 'desc' } },
        take: 5,
      }),
      prisma.artist.findMany({
        select: {
          id: true,
          totalEarnings: true,
          user: { select: { name: true, email: true } },
        },
        orderBy: { totalEarnings: 'desc' },
        take: 10,
      }),
    ]);

    const garmentDetails = await Promise.all(
      topGarments.map(async (item) => {
        const garment = await prisma.garment.findUnique({
          where: { id: item.garmentId },
        });
        return {
          garment: garment?.name,
          orders: item._count,
        };
      })
    );

    return res.json({
      summary: {
        totalUsers,
        totalOrders,
        totalRevenue: totalRevenue._sum.amount || 0,
        recentOrders,
      },
      topGarments: garmentDetails,
      artistPayouts,
    });
  } catch (error) {
    console.error('Get reports error:', error);
    return res.status(500).json({ error: 'Failed to generate reports' });
  }
};

export const createGarment = async (_req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { type, name, description, basePrice, sizes, colors, mockupImage } = _req.body;

    const garment = await prisma.garment.create({
      data: {
        type,
        name,
        description,
        basePrice: parseFloat(basePrice),
        sizes,
        colors,
        mockupImage,
      },
    });

    return res.status(201).json({ garment });
  } catch (error) {
    console.error('Create garment error:', error);
    return res.status(500).json({ error: 'Failed to create garment' });
  }
};

export const updateGarment = async (_req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { id } = _req.params;
    const updates = _req.body;

    const garment = await prisma.garment.update({
      where: { id },
      data: updates,
    });

    return res.json({ garment });
  } catch (error) {
    console.error('Update garment error:', error);
    return res.status(500).json({ error: 'Failed to update garment' });
  }
};

export const deleteGarment = async (_req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { id } = _req.params;

    await prisma.garment.update({
      where: { id },
      data: { isActive: false },
    });

    return res.json({ message: 'Garment deactivated successfully' });
  } catch (error) {
    console.error('Delete garment error:', error);
    return res.status(500).json({ error: 'Failed to delete garment' });
  }
};

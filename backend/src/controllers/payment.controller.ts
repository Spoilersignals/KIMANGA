import { Response } from 'express';
import stripe from '../config/stripe';
import prisma from '../config/database';
import { AuthRequest } from '../types';
import { sendOrderConfirmation } from '../utils/email.util';

export const createPaymentIntent = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { orderId } = req.body;

    const order = await prisma.order.findFirst({
      where: { id: orderId, userId: req.user!.id },
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.paymentStatus === 'COMPLETED') {
      return res.status(400).json({ error: 'Order already paid' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(order.totalPrice * 100),
      currency: 'usd',
      metadata: {
        orderId: order.id,
        userId: req.user!.id,
      },
    });

    await prisma.payment.upsert({
      where: { orderId: order.id },
      update: {
        stripePaymentId: paymentIntent.id,
      },
      create: {
        orderId: order.id,
        stripePaymentId: paymentIntent.id,
        amount: order.totalPrice,
        paymentMethod: 'stripe',
        status: 'PENDING',
      },
    });

    return res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (error) {
    console.error('Create payment intent error:', error);
    return res.status(500).json({ error: 'Failed to create payment intent' });
  }
};

export const confirmPayment = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { paymentIntentId } = req.body;

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId, {
      expand: ['charges'],
    });

    if (paymentIntent.status === 'succeeded') {
      const payment = await prisma.payment.findFirst({
        where: { stripePaymentId: paymentIntentId },
      });

      if (!payment) {
        return res.status(404).json({ error: 'Payment not found' });
      }

      const receiptUrl = ((paymentIntent as any).charges?.data?.[0]?.receipt_url as string) || null;

      await prisma.$transaction([
        prisma.payment.update({
          where: { id: payment.id },
          data: {
            status: 'COMPLETED',
            transactionId: paymentIntent.id,
            receiptUrl,
          },
        }),
        prisma.order.update({
          where: { id: payment.orderId },
          data: {
            paymentStatus: 'COMPLETED',
            orderStatus: 'APPROVED',
            approvedAt: new Date(),
          },
        }),
      ]);

      const order = await prisma.order.findUnique({
        where: { id: payment.orderId },
        include: { user: true },
      });

      if (order) {
        await sendOrderConfirmation(order.user.email, order);
      }

      return res.json({ success: true, payment });
    } else {
      return res.status(400).json({ error: 'Payment not completed' });
    }
  } catch (error) {
    console.error('Confirm payment error:', error);
    return res.status(500).json({ error: 'Failed to confirm payment' });
  }
};

export const getPaymentHistory = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const payments = await prisma.payment.findMany({
      where: {
        order: { userId: req.user!.id },
      },
      include: {
        order: {
          include: {
            garment: { select: { name: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return res.json({ payments });
  } catch (error) {
    console.error('Get payment history error:', error);
    return res.status(500).json({ error: 'Failed to fetch payment history' });
  }
};

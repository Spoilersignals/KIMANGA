import { Request, Response } from 'express';
import prisma from '../config/database';

export const getGarments = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { type } = req.query;

    const garments = await prisma.garment.findMany({
      where: {
        isActive: true,
        ...(type && { type: type as string }),
      },
      orderBy: { name: 'asc' },
    });

    return res.json({ garments });
  } catch (error) {
    console.error('Get garments error:', error);
    return res.status(500).json({ error: 'Failed to fetch garments' });
  }
};

export const getGarmentById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const garment = await prisma.garment.findUnique({
      where: { id },
    });

    if (!garment) {
      return res.status(404).json({ error: 'Garment not found' });
    }

    return res.json({ garment });
  } catch (error) {
    console.error('Get garment error:', error);
    return res.status(500).json({ error: 'Failed to fetch garment' });
  }
};

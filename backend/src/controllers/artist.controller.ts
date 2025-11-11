import { Response } from 'express';
import prisma from '../config/database';
import { AuthRequest } from '../types';

export const getArtistDashboard = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const artist = await prisma.artist.findUnique({
      where: { userId: req.user!.id },
      include: {
        templates: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!artist) {
      return res.status(404).json({ error: 'Artist profile not found' });
    }

    const stats = await prisma.template.aggregate({
      where: { artistId: artist.id },
      _sum: {
        downloads: true,
        views: true,
      },
      _count: true,
    });

    return res.json({
      artist: {
        id: artist.id,
        commissionRate: artist.commissionRate,
        totalEarnings: artist.totalEarnings,
        bio: artist.bio,
      },
      stats: {
        totalTemplates: stats._count,
        totalDownloads: stats._sum.downloads || 0,
        totalViews: stats._sum.views || 0,
      },
      recentTemplates: artist.templates,
    });
  } catch (error) {
    console.error('Get artist dashboard error:', error);
    return res.status(500).json({ error: 'Failed to fetch dashboard' });
  }
};

export const updateArtistProfile = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { bio, portfolio } = req.body;

    const artist = await prisma.artist.upsert({
      where: { userId: req.user!.id },
      update: {
        bio,
        portfolio,
      },
      create: {
        userId: req.user!.id,
        bio,
        portfolio,
      },
    });

    return res.json({ artist });
  } catch (error) {
    console.error('Update artist profile error:', error);
    return res.status(500).json({ error: 'Failed to update profile' });
  }
};

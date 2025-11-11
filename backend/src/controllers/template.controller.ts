import { Response } from 'express';
import prisma from '../config/database';
import cloudinary from '../config/cloudinary';
import { AuthRequest, CreateTemplateDto } from '../types';

export const getTemplates = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { page = 1, limit = 20, tags } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where = {
      isActive: true,
      ...(tags && { tags: { hasSome: (tags as string).split(',') } }),
    };

    const [templates, total] = await Promise.all([
      prisma.template.findMany({
        where,
        include: {
          artist: {
            include: { user: { select: { name: true, avatar: true } } },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: Number(limit),
      }),
      prisma.template.count({ where }),
    ]);

    return res.json({
      templates,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    console.error('Get templates error:', error);
    return res.status(500).json({ error: 'Failed to fetch templates' });
  }
};

export const getTemplateById = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const template = await prisma.template.update({
      where: { id },
      data: { views: { increment: 1 } },
      include: {
        artist: {
          include: { user: { select: { name: true, avatar: true } } },
        },
      },
    });

    return res.json({ template });
  } catch (error) {
    console.error('Get template error:', error);
    return res.status(500).json({ error: 'Failed to fetch template' });
  }
};

export const createTemplate = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { title, description, imagePath, previewImage, price, tags }: CreateTemplateDto = req.body;

    const artist = await prisma.artist.findUnique({
      where: { userId: req.user!.id },
    });

    if (!artist) {
      return res.status(403).json({ error: 'Artist profile required' });
    }

    let imageUrl = imagePath;
    if (imagePath.startsWith('data:image')) {
      const uploadResult = await cloudinary.uploader.upload(imagePath, {
        folder: 'templates',
        resource_type: 'image',
      });
      imageUrl = uploadResult.secure_url;
    }

    const template = await prisma.template.create({
      data: {
        artistId: artist.id,
        title,
        description,
        imagePath: imageUrl,
        previewImage: previewImage || imageUrl,
        price,
        tags: tags || [],
      },
      include: {
        artist: {
          include: { user: { select: { name: true } } },
        },
      },
    });

    return res.status(201).json({ template });
  } catch (error) {
    console.error('Create template error:', error);
    return res.status(500).json({ error: 'Failed to create template' });
  }
};

export const downloadTemplate = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const template = await prisma.template.findUnique({
      where: { id },
      include: { artist: true },
    });

    if (!template) {
      return res.status(404).json({ error: 'Template not found' });
    }

    await prisma.template.update({
      where: { id },
      data: { downloads: { increment: 1 } },
    });

    const commission = template.price * template.artist.commissionRate;
    await prisma.artist.update({
      where: { id: template.artistId },
      data: { totalEarnings: { increment: commission } },
    });

    return res.json({
      template: {
        id: template.id,
        imagePath: template.imagePath,
        title: template.title,
      },
      download: true,
    });
  } catch (error) {
    console.error('Download template error:', error);
    return res.status(500).json({ error: 'Failed to download template' });
  }
};

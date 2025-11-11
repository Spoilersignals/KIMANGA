import { Response } from 'express';
import prisma from '../config/database';
import cloudinary from '../config/cloudinary';
import { AuthRequest, CreateDesignDto } from '../types';

export const getDesigns = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const designs = await prisma.design.findMany({
      where: { userId: req.user!.id },
      include: {
        garment: true,
      },
      orderBy: { updatedAt: 'desc' },
    });

    return res.json({ designs });
  } catch (error) {
    console.error('Get designs error:', error);
    return res.status(500).json({ error: 'Failed to fetch designs' });
  }
};

export const getDesignById = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const design = await prisma.design.findFirst({
      where: {
        id,
        userId: req.user!.id,
      },
      include: { garment: true },
    });

    if (!design) {
      return res.status(404).json({ error: 'Design not found' });
    }

    return res.json({ design });
  } catch (error) {
    console.error('Get design error:', error);
    return res.status(500).json({ error: 'Failed to fetch design' });
  }
};

export const createDesign = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { garmentId, title, designData, previewImage, isDraft }: CreateDesignDto = req.body;

    let imageUrl = previewImage;
    if (previewImage && previewImage.startsWith('data:image')) {
      const uploadResult = await cloudinary.uploader.upload(previewImage, {
        folder: 'designs',
        resource_type: 'image',
      });
      imageUrl = uploadResult.secure_url;
    }

    const design = await prisma.design.create({
      data: {
        userId: req.user!.id,
        garmentId,
        title,
        designData,
        previewImage: imageUrl,
        isDraft: isDraft !== false,
      },
      include: { garment: true },
    });

    return res.status(201).json({ design });
  } catch (error) {
    console.error('Create design error:', error);
    return res.status(500).json({ error: 'Failed to create design' });
  }
};

export const updateDesign = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const { title, designData, previewImage, isDraft, isApproved } = req.body;

    const existingDesign = await prisma.design.findFirst({
      where: { id, userId: req.user!.id },
    });

    if (!existingDesign) {
      return res.status(404).json({ error: 'Design not found' });
    }

    let imageUrl = previewImage;
    if (previewImage && previewImage.startsWith('data:image')) {
      const uploadResult = await cloudinary.uploader.upload(previewImage, {
        folder: 'designs',
        resource_type: 'image',
      });
      imageUrl = uploadResult.secure_url;
    }

    const design = await prisma.design.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(designData && { designData }),
        ...(imageUrl && { previewImage: imageUrl }),
        ...(isDraft !== undefined && { isDraft }),
        ...(isApproved !== undefined && { isApproved }),
      },
      include: { garment: true },
    });

    return res.json({ design });
  } catch (error) {
    console.error('Update design error:', error);
    return res.status(500).json({ error: 'Failed to update design' });
  }
};

export const deleteDesign = async (req: AuthRequest, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const design = await prisma.design.findFirst({
      where: { id, userId: req.user!.id },
    });

    if (!design) {
      return res.status(404).json({ error: 'Design not found' });
    }

    await prisma.design.delete({ where: { id } });

    return res.json({ message: 'Design deleted successfully' });
  } catch (error) {
    console.error('Delete design error:', error);
    return res.status(500).json({ error: 'Failed to delete design' });
  }
};

import { Request } from 'express';
import { User } from '@prisma/client';

export interface AuthRequest extends Request {
  user?: User;
}

export interface RegisterDto {
  email: string;
  password: string;
  name: string;
  phone?: string;
  address?: string;
  role?: 'CUSTOMER' | 'ARTIST';
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface GoogleAuthDto {
  token: string;
}

export interface CreateDesignDto {
  garmentId: string;
  title: string;
  designData: string;
  previewImage?: string;
  isDraft?: boolean;
}

export interface CreateOrderDto {
  designId: string;
  garmentId: string;
  quantity: number;
  sizeBreakdown: Record<string, number>;
  brandingMethod: string;
}

export interface CreateTemplateDto {
  title: string;
  description?: string;
  imagePath: string;
  previewImage?: string;
  price: number;
  tags?: string[];
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

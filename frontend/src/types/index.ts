export interface User {
  id: string;
  email: string;
  name: string;
  role: 'CUSTOMER' | 'ARTIST' | 'ADMIN';
  phone?: string;
  address?: string;
  avatar?: string;
}

export interface Garment {
  id: string;
  type: string;
  name: string;
  description?: string;
  basePrice: number;
  sizes: string[];
  colors: string[];
  mockupImage: string;
  isActive: boolean;
}

export interface Design {
  id: string;
  userId: string;
  garmentId: string;
  title: string;
  designData: string;
  previewImage?: string;
  isApproved: boolean;
  isDraft: boolean;
  createdAt: string;
  updatedAt: string;
  garment?: Garment;
}

export interface Order {
  id: string;
  userId: string;
  designId: string;
  garmentId: string;
  quantity: number;
  sizeBreakdown: string;
  brandingMethod: string;
  totalPrice: number;
  orderStatus: string;
  paymentStatus: string;
  trackingNumber?: string;
  createdAt: string;
  design?: Design;
  garment?: Garment;
}

export interface Template {
  id: string;
  artistId: string;
  title: string;
  description?: string;
  imagePath: string;
  previewImage?: string;
  price: number;
  downloads: number;
  views: number;
  tags: string[];
  artist?: {
    user: {
      name: string;
      avatar?: string;
    };
  };
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}

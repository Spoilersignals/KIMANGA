import { PrismaClient, UserRole, BrandingMethod } from '@prisma/client';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  const hashedPassword = await bcrypt.hash('Admin@123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@garmentbranding.com' },
    update: {},
    create: {
      email: 'admin@garmentbranding.com',
      password: hashedPassword,
      name: 'System Administrator',
      role: UserRole.ADMIN,
      phone: '+254700000000',
      address: 'Nairobi, Kenya',
      emailVerified: true,
    },
  });

  console.log('✅ Admin user created:', admin.email);

  const artist = await prisma.user.upsert({
    where: { email: 'artist@example.com' },
    update: {},
    create: {
      email: 'artist@example.com',
      password: await bcrypt.hash('Artist@123', 10),
      name: 'Jane Artist',
      role: UserRole.ARTIST,
      phone: '+254711111111',
      emailVerified: true,
      artistProfile: {
        create: {
          commissionRate: 0.15,
          bio: 'Professional graphic designer with 5 years experience',
        },
      },
    },
  });

  console.log('✅ Artist user created:', artist.email);

  const customer = await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      email: 'customer@example.com',
      password: await bcrypt.hash('Customer@123', 10),
      name: 'John Customer',
      role: UserRole.CUSTOMER,
      phone: '+254722222222',
      address: '123 Main St, Nairobi',
      emailVerified: true,
    },
  });

  console.log('✅ Customer user created:', customer.email);

  const garments = [
    {
      type: 'T-SHIRT',
      name: 'Classic Cotton T-Shirt',
      description: 'Premium 100% cotton t-shirt',
      basePrice: 15.00,
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: ['White', 'Black', 'Navy', 'Red', 'Gray'],
      mockupImage: '/mockups/tshirt-white.png',
    },
    {
      type: 'HOODIE',
      name: 'Pullover Hoodie',
      description: 'Comfortable fleece hoodie',
      basePrice: 35.00,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Black', 'Navy', 'Gray', 'Maroon'],
      mockupImage: '/mockups/hoodie-black.png',
    },
    {
      type: 'CAP',
      name: 'Baseball Cap',
      description: 'Adjustable baseball cap',
      basePrice: 12.00,
      sizes: ['ONE SIZE'],
      colors: ['Black', 'White', 'Navy', 'Red'],
      mockupImage: '/mockups/cap-black.png',
    },
    {
      type: 'POLO',
      name: 'Polo Shirt',
      description: 'Classic polo shirt',
      basePrice: 22.00,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['White', 'Black', 'Navy', 'Red'],
      mockupImage: '/mockups/polo-white.png',
    },
  ];

  for (const garment of garments) {
    await prisma.garment.upsert({
      where: { id: garment.type.toLowerCase() },
      update: {},
      create: {
        id: garment.type.toLowerCase(),
        ...garment,
      },
    });
  }

  console.log('✅ Garments created');

  console.log('🎉 Seed completed successfully!');
  console.log('\n📝 Default credentials:');
  console.log('Admin: admin@garmentbranding.com / Admin@123');
  console.log('Artist: artist@example.com / Artist@123');
  console.log('Customer: customer@example.com / Customer@123');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

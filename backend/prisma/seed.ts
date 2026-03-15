import { PrismaClient, UserRole, UserStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create default Super Admin user
  const passwordHash = await bcrypt.hash('Admin@123456', 12);

  const superAdmin = await prisma.user.upsert({
    where: { email: 'admin@bluebell.com' },
    update: {},
    create: {
      name: 'Super Admin',
      email: 'admin@bluebell.com',
      phone: '+91-9999999999',
      passwordHash,
      role: UserRole.SUPER_ADMIN,
      status: UserStatus.ACTIVE,
    },
  });

  console.log(`Created Super Admin: ${superAdmin.email}`);

  // Create sample users for each role
  const sampleUsers = [
    { name: 'Rahul Sharma', email: 'rahul@bluebell.com', role: UserRole.SALES_AGENT },
    { name: 'Priya Patel', email: 'priya@bluebell.com', role: UserRole.SALES_MANAGER },
    { name: 'Amit Kumar', email: 'amit@bluebell.com', role: UserRole.ADMIN },
    { name: 'Sneha Reddy', email: 'sneha@bluebell.com', role: UserRole.FINANCE },
    { name: 'Vikram Singh', email: 'vikram@bluebell.com', role: UserRole.AUDITOR },
  ];

  for (const userData of sampleUsers) {
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: {
        name: userData.name,
        email: userData.email,
        passwordHash: await bcrypt.hash('User@123456', 12),
        role: userData.role,
        status: UserStatus.ACTIVE,
      },
    });
    console.log(`Created ${user.role}: ${user.email}`);
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

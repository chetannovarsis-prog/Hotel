const bcrypt = require('bcryptjs');
const prisma = require('./src/config/db');

async function seed() {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('Admin@1234', salt);

  const user = await prisma.user.create({
    data: {
      name: 'Hotel Green Admin',
      email: 'admin@hotelgreen.com',
      password: hashedPassword,
      role: 'SUPER_ADMIN'
    }
  });

  console.log('✅ Admin user created successfully!');
  console.log('Email   :', user.email);
  console.log('Password: Admin@1234');
  console.log('Role    :', user.role);
}

seed()
  .catch(e => console.error('❌ Error:', e.message))
  .finally(() => process.exit(0));

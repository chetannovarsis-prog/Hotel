const prisma = require('./src/config/db');
prisma.user.findMany({ select: { email: true, name: true, role: true } })
  .then(u => { 
    console.log('Users in DB:', JSON.stringify(u, null, 2)); 
  })
  .catch(e => console.error('Error:', e.message))
  .finally(() => process.exit(0));

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function createAdmin() {
  try {
    // Verificar se já existe um admin
    const existingAdmin = await prisma.user.findFirst({
      where: { role: 'ADMIN' }
    });

    if (existingAdmin) {
      console.log('✅ Usuário ADMIN já existe:', existingAdmin.email);
      await prisma.$disconnect();
      return;
    }

    // Criar usuário admin
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    const admin = await prisma.user.create({
      data: {
        name: 'Administrador',
        email: 'admin@abmix.tech',
        password: hashedPassword,
        role: 'ADMIN'
      }
    });

    console.log('✅ Usuário ADMIN criado com sucesso!');
    console.log('📧 Email: admin@abmix.tech');
    console.log('🔑 Senha: admin123');
    console.log('\n⚠️  IMPORTANTE: Altere a senha após o primeiro login!');
    
    await prisma.$disconnect();
  } catch (error) {
    console.error('❌ Erro ao criar admin:', error.message);
    await prisma.$disconnect();
    process.exit(1);
  }
}

createAdmin();

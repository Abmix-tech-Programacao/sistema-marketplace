const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function testConnection() {
  try {
    const count = await prisma.user.count();
    console.log('✅ Conexão com banco OK!');
    console.log('📊 Total de usuários:', count);
    await prisma.$disconnect();
  } catch (error) {
    console.error('❌ Erro ao conectar:', error.message);
    await prisma.$disconnect();
    process.exit(1);
  }
}

testConnection();

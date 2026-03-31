import { getPrismaClientClass } from 'src/generated/internal/class';
import { charactersMockData } from './mock.data';

const PrismaClient = getPrismaClientClass(__dirname);
const prisma = new PrismaClient();

async function main() {
  await prisma.character.deleteMany();
  await prisma.character.createMany({
    data: charactersMockData,
  });
}

main()
  .then(() => {
    console.log('Seed completed');
  })
  .catch((error) => {
    console.error('Seed failed', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

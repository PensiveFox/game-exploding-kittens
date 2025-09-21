import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function seedUsers() {
  // Очистка таблицы пользователей перед заполнением
  await prisma.user.deleteMany({});
  
  // Генерация хеша пароля
  const saltRounds = 10;
  const defaultPassword = await bcrypt.hash('password123', saltRounds);
  
  // Создание администратора
  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      password: defaultPassword,
      name: 'Администратор',
      role: Role.ADMIN
    },
  });
  
  console.log(`Создан администратор: ${admin.email}`);
  
  // Создание обычных пользователей
  const users = [
    {
      email: 'user1@example.com',
      password: defaultPassword,
      name: 'Иван Петров',
      role: Role.USER
    },
    {
      email: 'user2@example.com',
      password: defaultPassword,
      name: 'Анна Смирнова',
      role: Role.USER
    },
    {
      email: 'user3@example.com',
      password: defaultPassword,
      name: 'Сергей Иванов',
      role: Role.USER
    }
  ];
  
  for (const userData of users) {
    const user = await prisma.user.create({
      data: userData,
    });
    console.log(`Создан пользователь: ${user.email}`);
  }
  
  console.log('Заполнение пользователей завершено!');
}

// Запуск функции заполнения и обработка ошибок
seedUsers()
  .catch((e) => {
    console.error('Ошибка при заполнении пользователей:', e);
    process.exit(1);
  })
  .finally(() => {
    prisma.$disconnect().catch((e) => {
      console.error('Ошибка при отключении Prisma:', e);
    });
  });

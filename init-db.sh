#!/bin/bash

# Скрипт для инициализации базы данных и запуска Prisma

# Проверяем, что Docker запущен и контейнеры работают
echo "Проверка статуса Docker контейнеров..."
if ! docker ps | grep -q "postgres-reading-diary"; then
  echo "PostgreSQL контейнер не запущен. Запускаем контейнеры..."
  docker-compose up -d
  echo "Ожидаем 10 секунд, пока база данных загрузится..."
  sleep 10
fi

# Генерируем клиент Prisma
echo "Генерация Prisma клиента..."
npx prisma generate

# Выполняем миграцию базы данных
echo "Выполнение миграции базы данных..."
npx prisma migrate dev --name init

echo "Инициализация базы данных завершена."

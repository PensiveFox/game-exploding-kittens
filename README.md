# Reading Diary с AI-поиском цитат

Приложение для ведения дневника чтения с возможностью поиска цитат с использованием AI.

## Настройка проекта

### Предварительные требования
- Docker и Docker Compose
- Node.js (v16 или выше)
- npm или yarn

### Шаги для запуска

1. **Запуск базы данных и инфраструктуры**

```bash
# Запускаем PostgreSQL, Redis и pgAdmin
docker-compose up -d
```

2. **Настройка переменных окружения**

```bash
# Скопируйте пример конфигурации и отредактируйте для вашего окружения
cp .env.example .env
```

3. **Установка зависимостей**

```bash
npm install
```

4. **Инициализация базы данных**

```bash
# Генерация Prisma клиента и выполнение миграций
./init-db.sh
```

## Работа с базой данных

### Prisma Studio

Для просмотра и редактирования данных в базе данных через веб-интерфейс:

```bash
npx prisma studio
```

### pgAdmin

pgAdmin доступен по адресу [http://localhost:5050](http://localhost:5050)
- Email: admin@example.com
- Password: admin

После входа необходимо добавить сервер:
1. Нажмите "Add New Server"
2. Имя: ReadingDiary
3. На вкладке Connection введите:
   - Host: postgres
   - Port: 5432
   - Username: postgres
   - Password: postgres
   - Database: game-exploding-kittens

## Структура проекта

- `prisma/` - Схема Prisma и миграции
- `src/prisma/` - Модуль Prisma для NestJS
- `docker-compose.yml` - Конфигурация Docker для инфраструктуры
- `.env` - Переменные окружения для проекта



fuser -k 3000/tcp 3001/tcp 4000/tcp
# Quick Setup Guide

## 🚀 Get Started in 5 Minutes

### 1. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and update your PostgreSQL credentials:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/task_management?schema=public"
```

Then run:
```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Backend running on: http://localhost:5000

### 2. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend running on: http://localhost:5173

### 3. Login

Visit http://localhost:5173 and login with:
- **Email**: `admin@example.com`
- **Password**: `password123`

### 4. Start Using

1. ✅ Dashboard loads with sample workspace
2. ✅ Click "Open Board" to see the Kanban board
3. ✅ Drag and drop tasks between columns
4. ✅ Click "+ Add Task" to create new tasks
5. ✅ Click on tasks to edit them
6. ✅ Check notifications bell for updates

## 🎯 What's Included

- ✅ Full authentication system (JWT)
- ✅ Role-based access control
- ✅ Kanban board with drag & drop
- ✅ Task management (CRUD)
- ✅ Notifications system
- ✅ Activity logging
- ✅ Responsive UI
- ✅ Clean architecture
- ✅ Production-ready code

## 📝 Default Test Users

| Email | Password | Role |
|-------|----------|------|
| admin@example.com | password123 | Admin |
| manager@example.com | password123 | Manager |
| member@example.com | password123 | Member |

## 🛠️ Common Commands

### Backend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Run production build
npm run prisma:studio # Open Prisma Studio (DB GUI)
```

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

## 📚 Need Help?

Check the main [README.md](./README.md) for detailed documentation.

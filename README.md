# Task Management System

A production-ready, full-stack task management system similar to Jira, built with modern technologies and best practices.

## 🚀 Tech Stack

### Backend
- **Node.js** with **TypeScript**
- **Express.js** - Fast, minimalist web framework
- **PostgreSQL** - Powerful relational database
- **Prisma ORM** - Next-generation ORM for Node.js
- **JWT Authentication** - Secure token-based authentication
- **RBAC** - Role-Based Access Control (Admin, Manager, Member)
- **Zod** - TypeScript-first schema validation

### Frontend
- **React 18** with **TypeScript**
- **Vite** - Next generation frontend tooling
- **React Query** - Powerful data synchronization
- **Zustand** - Lightweight state management
- **React Router** - Client-side routing
- **@dnd-kit** - Modern drag and drop toolkit
- **Axios** - Promise-based HTTP client

## ✨ Features

### Authentication & Authorization
- ✅ User registration and login
- ✅ JWT-based authentication with refresh tokens
- ✅ Role-based access control (Admin, Manager, Member)
- ✅ Protected routes and API endpoints
- ✅ Secure password hashing with bcrypt

### Workspace Management
- ✅ Create and manage workspaces
- ✅ Create projects within workspaces
- ✅ Organize work hierarchically

### Kanban Board
- ✅ Visual kanban board with columns
- ✅ Drag and drop tasks between columns
- ✅ Task reordering with automatic order management
- ✅ Real-time board updates (polling)
- ✅ Customizable columns

### Task Management
- ✅ Create, read, update, delete tasks
- ✅ Task priorities (Low, Medium, High, Urgent)
- ✅ Task statuses (To Do, In Progress, Done)
- ✅ Assign tasks to team members
- ✅ Rich task descriptions
- ✅ Soft delete for tasks
- ✅ Task filtering and search

### Notifications
- ✅ Real-time notifications for task assignments
- ✅ Notification panel with unread count
- ✅ Mark notifications as read
- ✅ Delete notifications

### Activity Logging
- ✅ Track all important actions
- ✅ View activity history
- ✅ Task-specific activity timeline

### Code Quality
- ✅ Clean architecture (Controllers → Services → Repositories)
- ✅ SOLID principles
- ✅ Centralized error handling
- ✅ Input validation
- ✅ TypeScript for type safety
- ✅ Production-ready code structure

## 📁 Project Structure

```
task-management-system/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma           # Database schema
│   │   └── seed.ts                 # Database seeding
│   ├── src/
│   │   ├── config/
│   │   │   └── index.ts            # Configuration
│   │   ├── controllers/            # Route controllers
│   │   ├── middleware/             # Express middleware
│   │   ├── routes/                 # API routes
│   │   ├── services/               # Business logic
│   │   ├── utils/                  # Utility functions
│   │   ├── validators/             # Request validation
│   │   ├── lib/
│   │   │   └── prisma.ts           # Prisma client
│   │   ├── app.ts                  # Express app
│   │   └── server.ts               # Server entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/                    # API client functions
│   │   ├── components/             # React components
│   │   │   ├── kanban/             # Kanban board components
│   │   │   ├── layout/             # Layout components
│   │   │   ├── notifications/      # Notification components
│   │   │   └── task/               # Task components
│   │   ├── hooks/                  # Custom React hooks
│   │   ├── lib/                    # Libraries
│   │   ├── pages/                  # Page components
│   │   ├── store/                  # State management
│   │   ├── types/                  # TypeScript types
│   │   ├── App.tsx                 # Main app component
│   │   ├── main.tsx                # App entry point
│   │   └── index.css               # Global styles
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── .env.example
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+
- Git

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup environment variables:**
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` file with your configuration:**
   ```env
   NODE_ENV=development
   PORT=5000

   # Update with your PostgreSQL credentials
   DATABASE_URL="postgresql://username:password@localhost:5432/task_management?schema=public"

   # Generate secure random strings for production
   JWT_ACCESS_SECRET=your-super-secret-access-key-change-this
   JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this
   JWT_ACCESS_EXPIRY=15m
   JWT_REFRESH_EXPIRY=7d

   CORS_ORIGIN=http://localhost:5173
   ```

5. **Generate Prisma client:**
   ```bash
   npm run prisma:generate
   ```

6. **Run database migrations:**
   ```bash
   npm run prisma:migrate
   ```

7. **Seed the database with sample data:**
   ```bash
   npm run prisma:seed
   ```

8. **Start the development server:**
   ```bash
   npm run dev
   ```

   The backend should now be running on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup environment variables:**
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` file (optional - uses proxy by default):**
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

   The frontend should now be running on `http://localhost:5173`

## 👤 Test Users

After seeding the database, you can login with these test accounts:

| Email | Password | Role |
|-------|----------|------|
| admin@example.com | password123 | Admin |
| manager@example.com | password123 | Manager |
| member@example.com | password123 | Member |

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/profile` - Get current user profile

### Users
- `GET /api/users` - Get all users (Admin/Manager only)
- `GET /api/users/:id` - Get user by ID

### Workspaces
- `POST /api/workspaces` - Create workspace
- `GET /api/workspaces` - Get user's workspaces
- `GET /api/workspaces/:id` - Get workspace by ID

### Projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project by ID
- `GET /api/projects/workspace/:workspaceId` - Get projects by workspace

### Boards
- `POST /api/boards` - Create board
- `GET /api/boards/:id` - Get board with columns and tasks
- `GET /api/boards/project/:projectId` - Get boards by project
- `POST /api/boards/columns` - Create column
- `PATCH /api/boards/columns/:id` - Update column
- `DELETE /api/boards/columns/:id` - Delete column

### Tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks` - Get tasks (with filters)
- `GET /api/tasks/:id` - Get task by ID
- `PATCH /api/tasks/:id` - Update task
- `POST /api/tasks/:id/move` - Move task to different column
- `DELETE /api/tasks/:id` - Delete task (soft delete)

### Notifications
- `GET /api/notifications` - Get user notifications
- `PATCH /api/notifications/:id/read` - Mark notification as read
- `POST /api/notifications/read-all` - Mark all as read
- `DELETE /api/notifications/:id` - Delete notification

### Activities
- `GET /api/activities` - Get activity logs (with filters)
- `GET /api/activities/task/:taskId` - Get task activities

## 🏗️ Architecture

### Backend Architecture

```
Request → Routes → Middleware → Controllers → Services → Prisma → Database
                                                ↓
                                          Error Handler
```

**Layers:**
- **Routes**: Define API endpoints and apply middleware
- **Controllers**: Handle HTTP requests/responses
- **Services**: Business logic and database operations
- **Middleware**: Authentication, authorization, validation, error handling
- **Utilities**: Helper functions (JWT, password hashing, errors)

### Frontend Architecture

```
Component → Hook → API Client → Backend API
    ↓         ↓
  State   React Query Cache
```

**Key Concepts:**
- **React Query**: Server state management, caching, and synchronization
- **Zustand**: Client state (auth state)
- **API Client**: Centralized axios instance with interceptors
- **Hooks**: Reusable data fetching and mutation logic

## 🔒 Security Features

1. **JWT Authentication**
   - Access tokens (short-lived, 15 minutes)
   - Refresh tokens (long-lived, 7 days)
   - Automatic token refresh on 401 errors

2. **Password Security**
   - Bcrypt hashing with salt rounds
   - Minimum password length enforcement

3. **RBAC (Role-Based Access Control)**
   - Route-level authorization
   - Endpoint-level permissions

4. **Input Validation**
   - Zod schema validation
   - Sanitization of user inputs

5. **Error Handling**
   - Centralized error middleware
   - Safe error messages (no sensitive info leakage)

6. **CORS Protection**
   - Configurable allowed origins

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop and mobile
- **Loading States**: Spinners for async operations
- **Error Handling**: User-friendly error messages
- **Optimistic Updates**: Immediate UI feedback
- **Drag and Drop**: Smooth task movement with visual feedback
- **Real-time Updates**: Polling for board updates (10s interval)
- **Priority Colors**: Visual priority indicators
- **Clean Interface**: Jira-inspired modern UI

## 🚀 Production Deployment

### Backend Deployment

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Set production environment variables**

3. **Run migrations:**
   ```bash
   npm run prisma:migrate
   ```

4. **Start production server:**
   ```bash
   npm start
   ```

### Frontend Deployment

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder to your hosting service**

### Recommended Services

- **Backend**: Railway, Heroku, AWS, DigitalOcean
- **Frontend**: Vercel, Netlify, AWS S3 + CloudFront
- **Database**: Railway, Supabase, AWS RDS, DigitalOcean Managed Databases

## 🧪 Testing

### Manual Testing Steps

1. **User Registration & Login**
   - Register a new account
   - Login with credentials
   - Verify JWT tokens are stored

2. **Workspace Management**
   - Create a workspace
   - Verify it appears in dashboard

3. **Project Management**
   - Create a project in workspace
   - Verify board is auto-created

4. **Task Management**
   - Create tasks in columns
   - Drag tasks between columns
   - Edit task details
   - Delete tasks
   - Assign tasks to users

5. **Notifications**
   - Assign a task to another user
   - Verify notification is created
   - Mark notification as read

## 🐛 Troubleshooting

### Database Connection Issues

- Verify PostgreSQL is running
- Check DATABASE_URL format
- Ensure database exists

### Port Already in Use

```bash
# Backend (port 5000)
lsof -ti:5000 | xargs kill -9

# Frontend (port 5173)
lsof -ti:5173 | xargs kill -9
```

### Prisma Issues

```bash
# Reset Prisma client
npx prisma generate

# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

### Frontend Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Additional Resources

- [Prisma Documentation](https://www.prisma.io/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [React Query Docs](https://tanstack.com/query/latest/docs/react/overview)
- [dnd-kit Documentation](https://docs.dndkit.com/)

## 📝 License

MIT License - feel free to use this project for learning or as a foundation for your own applications.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue in the GitHub repository.

---

**Built with ❤️ using modern web technologies**

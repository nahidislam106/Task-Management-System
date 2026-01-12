import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create users
  const hashedPassword = await bcrypt.hash('password123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      password: hashedPassword,
      role: Role.ADMIN,
    },
  });

  const manager = await prisma.user.upsert({
    where: { email: 'manager@example.com' },
    update: {},
    create: {
      email: 'manager@example.com',
      name: 'Manager User',
      password: hashedPassword,
      role: Role.MANAGER,
    },
  });

  const member = await prisma.user.upsert({
    where: { email: 'member@example.com' },
    update: {},
    create: {
      email: 'member@example.com',
      name: 'Member User',
      password: hashedPassword,
      role: Role.MEMBER,
    },
  });

  // Create workspace
  const workspace = await prisma.workspace.create({
    data: {
      name: 'Default Workspace',
      ownerId: admin.id,
    },
  });

  // Create project
  const project = await prisma.project.create({
    data: {
      name: 'Sample Project',
      description: 'A sample project for task management',
      workspaceId: workspace.id,
    },
  });

  // Create board
  const board = await prisma.board.create({
    data: {
      name: 'Main Board',
      projectId: project.id,
    },
  });

  // Create columns
  const todoColumn = await prisma.column.create({
    data: {
      title: 'To Do',
      order: 0,
      boardId: board.id,
    },
  });

  const inProgressColumn = await prisma.column.create({
    data: {
      title: 'In Progress',
      order: 1,
      boardId: board.id,
    },
  });

  const doneColumn = await prisma.column.create({
    data: {
      title: 'Done',
      order: 2,
      boardId: board.id,
    },
  });

  // Create sample tasks
  await prisma.task.createMany({
    data: [
      {
        title: 'Setup development environment',
        description: 'Install all necessary tools and dependencies',
        columnId: doneColumn.id,
        assigneeId: member.id,
        order: 0,
      },
      {
        title: 'Design database schema',
        description: 'Create ERD and design the database structure',
        columnId: inProgressColumn.id,
        assigneeId: manager.id,
        order: 0,
      },
      {
        title: 'Implement authentication',
        description: 'Add JWT-based authentication system',
        columnId: todoColumn.id,
        assigneeId: member.id,
        order: 0,
      },
      {
        title: 'Create API endpoints',
        description: 'Develop RESTful API endpoints',
        columnId: todoColumn.id,
        order: 1,
      },
    ],
  });

  console.log('Database seeded successfully!');
  console.log('\nTest Users:');
  console.log('Admin: admin@example.com / password123');
  console.log('Manager: manager@example.com / password123');
  console.log('Member: member@example.com / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

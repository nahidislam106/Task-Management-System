import { z } from 'zod';
import { TaskStatus, Priority } from '@prisma/client';

export const createTaskSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().optional(),
    columnId: z.string().uuid('Invalid column ID'),
    assigneeId: z.string().uuid('Invalid assignee ID').optional(),
    priority: z.nativeEnum(Priority).optional(),
    status: z.nativeEnum(TaskStatus).optional(),
  }),
});

export const updateTaskSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid task ID'),
  }),
  body: z.object({
    title: z.string().min(1, 'Title is required').optional(),
    description: z.string().optional(),
    columnId: z.string().uuid('Invalid column ID').optional(),
    assigneeId: z.string().uuid('Invalid assignee ID').optional().nullable(),
    priority: z.nativeEnum(Priority).optional(),
    status: z.nativeEnum(TaskStatus).optional(),
    order: z.number().int().optional(),
  }),
});

export const moveTaskSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid task ID'),
  }),
  body: z.object({
    columnId: z.string().uuid('Invalid column ID'),
    order: z.number().int().min(0, 'Order must be non-negative'),
  }),
});

export const getTasksSchema = z.object({
  query: z.object({
    columnId: z.string().uuid('Invalid column ID').optional(),
    assigneeId: z.string().uuid('Invalid assignee ID').optional(),
    status: z.nativeEnum(TaskStatus).optional(),
    priority: z.nativeEnum(Priority).optional(),
    search: z.string().optional(),
    page: z.string().regex(/^\d+$/).optional(),
    limit: z.string().regex(/^\d+$/).optional(),
  }),
});

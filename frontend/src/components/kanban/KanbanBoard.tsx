import React, { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { Board, Task } from '../../types';
import { KanbanColumn } from './KanbanColumn';
import { TaskCard } from './TaskCard';
import { useMoveTask } from '../../hooks/useTasks';
import './KanbanBoard.css';

interface KanbanBoardProps {
  board: Board;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onAddTask: (columnId: string) => void;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  board,
  onEditTask,
  onDeleteTask,
  onAddTask,
}) => {
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const moveTaskMutation = useMoveTask();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = findTaskById(active.id as string);
    setActiveTask(task);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      setActiveTask(null);
      return;
    }

    const activeTask = findTaskById(active.id as string);
    const overTask = findTaskById(over.id as string);

    if (!activeTask) {
      setActiveTask(null);
      return;
    }

    // If dropped over another task
    if (overTask && activeTask.id !== overTask.id) {
      const activeColumn = findColumnByTaskId(activeTask.id);
      const overColumn = findColumnByTaskId(overTask.id);

      if (activeColumn && overColumn) {
        const isSameColumn = activeColumn.id === overColumn.id;
        const targetColumnId = overColumn.id;
        const overTaskIndex = overColumn.tasks?.findIndex((t) => t.id === overTask.id) || 0;

        moveTaskMutation.mutate({
          id: activeTask.id,
          data: {
            columnId: targetColumnId,
            order: overTaskIndex,
          },
        });
      }
    }
    // If dropped over a column
    else if (!overTask) {
      const overColumn = board.columns?.find((col) => col.id === over.id);
      if (overColumn) {
        const newOrder = overColumn.tasks?.length || 0;
        moveTaskMutation.mutate({
          id: activeTask.id,
          data: {
            columnId: overColumn.id,
            order: newOrder,
          },
        });
      }
    }

    setActiveTask(null);
  };

  const findTaskById = (taskId: string): Task | null => {
    for (const column of board.columns || []) {
      const task = column.tasks?.find((t) => t.id === taskId);
      if (task) return task;
    }
    return null;
  };

  const findColumnByTaskId = (taskId: string) => {
    return board.columns?.find((col) => col.tasks?.some((t) => t.id === taskId));
  };

  const sortedColumns = [...(board.columns || [])].sort((a, b) => a.order - b.order);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="kanban-board">
        {sortedColumns.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
            onAddTask={onAddTask}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? (
          <TaskCard task={activeTask} onEdit={() => {}} onDelete={() => {}} />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

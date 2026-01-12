import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Column, Task } from '../../types';
import { TaskCard } from './TaskCard';
import './KanbanColumn.css';

interface KanbanColumnProps {
  column: Column;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onAddTask: (columnId: string) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  column,
  onEditTask,
  onDeleteTask,
  onAddTask,
}) => {
  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  const tasks = column.tasks || [];
  const taskIds = tasks.map((t) => t.id);

  return (
    <div className="kanban-column">
      <div className="column-header">
        <div className="column-title-wrapper">
          <h3 className="column-title">{column.title}</h3>
          <span className="column-count">{tasks.length}</span>
        </div>
        <button className="column-add-btn" onClick={() => onAddTask(column.id)}>
          + Add Task
        </button>
      </div>

      <div ref={setNodeRef} className="column-tasks">
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={onEditTask} onDelete={onDeleteTask} />
          ))}
        </SortableContext>

        {tasks.length === 0 && (
          <div className="column-empty">
            <p>No tasks yet</p>
            <button className="empty-add-btn" onClick={() => onAddTask(column.id)}>
              + Add first task
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

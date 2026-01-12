import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { KanbanBoard } from '../components/kanban/KanbanBoard';
import { TaskModal } from '../components/task/TaskModal';
import { NotificationPanel } from '../components/notifications/NotificationPanel';
import { Spinner } from '../components/Spinner';
import { Task } from '../types';
import { useBoard } from '../hooks/useBoards';
import { useDeleteTask } from '../hooks/useTasks';
import './BoardPage.css';

export const BoardPage: React.FC = () => {
  const { boardId } = useParams<{ boardId: string }>();
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedColumnId, setSelectedColumnId] = useState<string>('');
  const [isNotificationPanelOpen, setIsNotificationPanelOpen] = useState(false);

  const { data: board, isLoading, error } = useBoard(boardId || '');
  const deleteTaskMutation = useDeleteTask();

  const handleAddTask = (columnId: string) => {
    setSelectedColumnId(columnId);
    setSelectedTask(null);
    setIsTaskModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setSelectedColumnId(task.columnId);
    setIsTaskModalOpen(true);
  };

  const handleDeleteTask = (taskId: string) => {
    deleteTaskMutation.mutate(taskId);
  };

  const handleCloseModal = () => {
    setIsTaskModalOpen(false);
    setSelectedTask(null);
  };

  if (isLoading) {
    return (
      <div>
        <Navbar onNotificationsClick={() => setIsNotificationPanelOpen(true)} />
        <Spinner />
      </div>
    );
  }

  if (error || !board) {
    return (
      <div>
        <Navbar onNotificationsClick={() => setIsNotificationPanelOpen(true)} />
        <div className="error-container">
          <h2>Board not found</h2>
          <p>The board you're looking for doesn't exist or you don't have access to it.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="board-page">
      <Navbar onNotificationsClick={() => setIsNotificationPanelOpen(true)} />

      <div className="board-header">
        <div>
          <h1 className="board-title">{board.name}</h1>
          <p className="board-breadcrumb">
            {board.project?.workspace?.name} / {board.project?.name}
          </p>
        </div>
      </div>

      <KanbanBoard
        board={board}
        onEditTask={handleEditTask}
        onDeleteTask={handleDeleteTask}
        onAddTask={handleAddTask}
      />

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={handleCloseModal}
        columnId={selectedColumnId}
        task={selectedTask}
      />

      <NotificationPanel
        isOpen={isNotificationPanelOpen}
        onClose={() => setIsNotificationPanelOpen(false)}
      />
    </div>
  );
};

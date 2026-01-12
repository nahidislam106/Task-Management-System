import React, { useState } from 'react';
import { Modal } from '../Modal';
import { Input } from '../Input';
import { Button } from '../Button';
import { Task, Priority, TaskStatus } from '../../types';
import { useCreateTask, useUpdateTask } from '../../hooks/useTasks';
import { useUsers } from '../../hooks/useUsers';
import './TaskModal.css';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  columnId: string;
  task?: Task | null;
}

export const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, columnId, task }) => {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [priority, setPriority] = useState<Priority>(task?.priority || Priority.MEDIUM);
  const [assigneeId, setAssigneeId] = useState(task?.assigneeId || '');

  const createTaskMutation = useCreateTask();
  const updateTaskMutation = useUpdateTask();
  const { data: users } = useUsers();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    if (task) {
      updateTaskMutation.mutate(
        {
          id: task.id,
          data: {
            title,
            description,
            priority,
            assigneeId: assigneeId || null,
          },
        },
        {
          onSuccess: () => {
            onClose();
          },
        }
      );
    } else {
      createTaskMutation.mutate(
        {
          title,
          description,
          columnId,
          priority,
          assigneeId: assigneeId || undefined,
        },
        {
          onSuccess: () => {
            onClose();
            setTitle('');
            setDescription('');
            setPriority(Priority.MEDIUM);
            setAssigneeId('');
          },
        }
      );
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={task ? 'Edit Task' : 'Create Task'}>
      <form onSubmit={handleSubmit} className="task-form">
        <Input
          label="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title..."
          required
        />

        <div className="input-group">
          <label className="input-label">Description</label>
          <textarea
            className="input textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a description..."
            rows={4}
          />
        </div>

        <div className="input-group">
          <label className="input-label">Priority</label>
          <select
            className="input"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value={Priority.LOW}>Low</option>
            <option value={Priority.MEDIUM}>Medium</option>
            <option value={Priority.HIGH}>High</option>
            <option value={Priority.URGENT}>Urgent</option>
          </select>
        </div>

        <div className="input-group">
          <label className="input-label">Assignee</label>
          <select
            className="input"
            value={assigneeId}
            onChange={(e) => setAssigneeId(e.target.value)}
          >
            <option value="">Unassigned</option>
            {users?.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} ({user.email})
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={createTaskMutation.isPending || updateTaskMutation.isPending}
          >
            {task ? 'Update Task' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

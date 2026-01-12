import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { NotificationPanel } from '../components/notifications/NotificationPanel';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Input } from '../components/Input';
import { Spinner } from '../components/Spinner';
import { useWorkspaces, useCreateWorkspace, useCreateProject } from '../hooks/useWorkspaces';
import { useBoardsByProject, useCreateBoard } from '../hooks/useBoards';
import './DashboardPage.css';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [isNotificationPanelOpen, setIsNotificationPanelOpen] = useState(false);
  const [isWorkspaceModalOpen, setIsWorkspaceModalOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState('');
  const [workspaceName, setWorkspaceName] = useState('');
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');

  const { data: workspaces, isLoading } = useWorkspaces();
  const createWorkspaceMutation = useCreateWorkspace();
  const createProjectMutation = useCreateProject();
  const createBoardMutation = useCreateBoard();

  const handleCreateWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    createWorkspaceMutation.mutate(
      { name: workspaceName },
      {
        onSuccess: () => {
          setIsWorkspaceModalOpen(false);
          setWorkspaceName('');
        },
      }
    );
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    createProjectMutation.mutate(
      {
        name: projectName,
        description: projectDescription,
        workspaceId: selectedWorkspaceId,
      },
      {
        onSuccess: (project) => {
          // Automatically create a board for the project
          createBoardMutation.mutate(
            {
              name: 'Main Board',
              projectId: project.id,
            },
            {
              onSuccess: (board) => {
                navigate(`/board/${board.id}`);
              },
            }
          );
          setIsProjectModalOpen(false);
          setProjectName('');
          setProjectDescription('');
        },
      }
    );
  };

  const openProjectModal = (workspaceId: string) => {
    setSelectedWorkspaceId(workspaceId);
    setIsProjectModalOpen(true);
  };

  if (isLoading) {
    return (
      <div>
        <Navbar onNotificationsClick={() => setIsNotificationPanelOpen(true)} />
        <Spinner />
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <Navbar onNotificationsClick={() => setIsNotificationPanelOpen(true)} />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>My Workspaces</h1>
          <Button onClick={() => setIsWorkspaceModalOpen(true)}>+ Create Workspace</Button>
        </div>

        {workspaces && workspaces.length === 0 ? (
          <div className="empty-state">
            <h2>No workspaces yet</h2>
            <p>Create your first workspace to get started</p>
            <Button onClick={() => setIsWorkspaceModalOpen(true)}>Create Workspace</Button>
          </div>
        ) : (
          <div className="workspaces-grid">
            {workspaces?.map((workspace) => (
              <div key={workspace.id} className="workspace-card">
                <div className="workspace-header">
                  <h3>{workspace.name}</h3>
                  <Button size="sm" onClick={() => openProjectModal(workspace.id)}>
                    + Project
                  </Button>
                </div>

                <div className="projects-list">
                  {workspace.projects && workspace.projects.length > 0 ? (
                    workspace.projects.map((project) => (
                      <div key={project.id} className="project-item">
                        <div>
                          <h4>{project.name}</h4>
                          {project.description && <p>{project.description}</p>}
                        </div>
                        {project.boards && project.boards.length > 0 && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => navigate(`/board/${project.boards![0].id}`)}
                          >
                            Open Board →
                          </Button>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="no-projects">No projects yet</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Workspace Modal */}
      <Modal
        isOpen={isWorkspaceModalOpen}
        onClose={() => setIsWorkspaceModalOpen(false)}
        title="Create Workspace"
      >
        <form onSubmit={handleCreateWorkspace} className="modal-form">
          <Input
            label="Workspace Name"
            value={workspaceName}
            onChange={(e) => setWorkspaceName(e.target.value)}
            placeholder="Enter workspace name"
            required
          />
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => setIsWorkspaceModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={createWorkspaceMutation.isPending}>
              Create
            </Button>
          </div>
        </form>
      </Modal>

      {/* Create Project Modal */}
      <Modal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        title="Create Project"
      >
        <form onSubmit={handleCreateProject} className="modal-form">
          <Input
            label="Project Name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Enter project name"
            required
          />
          <div className="input-group">
            <label className="input-label">Description</label>
            <textarea
              className="input textarea"
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              placeholder="Add a description..."
              rows={3}
            />
          </div>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => setIsProjectModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={createProjectMutation.isPending}>
              Create
            </Button>
          </div>
        </form>
      </Modal>

      <NotificationPanel
        isOpen={isNotificationPanelOpen}
        onClose={() => setIsNotificationPanelOpen(false)}
      />
    </div>
  );
};

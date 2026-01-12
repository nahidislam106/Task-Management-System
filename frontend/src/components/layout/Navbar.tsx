import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/auth.store';
import { useLogout } from '../../hooks/useAuth';
import { useNotifications } from '../../hooks/useNotifications';
import './Navbar.css';

interface NavbarProps {
  onNotificationsClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNotificationsClick }) => {
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogout();
  const { data: notificationsData } = useNotifications({ limit: 1 });

  const unreadCount = notificationsData?.unreadCount || 0;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-brand">
          📋 TaskFlow
        </Link>

        <div className="navbar-actions">
          <button className="notification-btn" onClick={onNotificationsClick}>
            🔔
            {unreadCount > 0 && <span className="notification-count">{unreadCount}</span>}
          </button>

          <div className="user-menu">
            <div className="user-avatar">{user?.name.charAt(0).toUpperCase()}</div>
            <div className="user-info">
              <span className="user-name">{user?.name}</span>
              <span className="user-role">{user?.role}</span>
            </div>
            <button
              className="logout-btn"
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

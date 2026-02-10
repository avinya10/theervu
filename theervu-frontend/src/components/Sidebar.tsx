import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Sidebar.css';

export function Sidebar() {
  const { user } = useApp();
  const location = useLocation();

  if (!user) return null;

  const getStudentMenuItems = () => [
    { path: '/student/dashboard', label: 'Dashboard' },
    { path: '/student/raise-complaint', label: 'Raise Complaint' },
    { path: '/student/my-tickets', label: 'My Tickets' },
  ];

  const getStaffMenuItems = () => [
    { path: '/staff/dashboard', label: 'Dashboard' },
    { path: '/staff/tickets', label: 'All Tickets' },
  ];

  const getAdminMenuItems = () => [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/tickets', label: 'All Tickets' },
    { path: '/admin/users', label: 'Users' },
  ];

  const getMenuItems = () => {
    switch (user.role) {
      case 'Student':
        return getStudentMenuItems();
      case 'Support Staff':
        return getStaffMenuItems();
      case 'Admin':
        return getAdminMenuItems();
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

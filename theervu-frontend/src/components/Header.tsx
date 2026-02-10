import { useApp } from '../context/AppContext';
import './Header.css';

export function Header() {
  const { user, logout } = useApp();

  if (!user) return null;

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-logo">THEERVU</h1>
        <div className="header-user">
          <div className="header-avatar">{getInitials(user.name)}</div>
          <div className="header-user-info">
            <span className="header-user-name">{user.name}</span>
            <span className="header-user-role">{user.role}</span>
          </div>
          <button className="header-logout" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

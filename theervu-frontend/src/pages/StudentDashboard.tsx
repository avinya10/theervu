import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Card } from '../components/Card';
import './StudentDashboard.css';

export function StudentDashboard() {
  const { user, tickets, logout } = useApp();
  const navigate = useNavigate();

  const userTickets = tickets.filter((t) => t.createdBy === user?.email);
  const activeTickets = userTickets.filter((t) => t.status !== 'Resolved' && t.status !== 'Closed');
  const pendingTickets = userTickets.filter((t) => t.status === 'Pending');
  const resolvedTickets = userTickets.filter((t) => t.status === 'Resolved');
  const urgentTickets = userTickets.filter((t) => t.priority === 'Urgent' && t.status !== 'Resolved' && t.status !== 'Closed');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="student-dashboard">
      <div className="student-dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2>Welcome back, {user?.name}!</h2>
          <p className="student-dashboard-subtitle">Manage your complaints and track their status</p>
        </div>
        <button 
          onClick={handleLogout}
          style={{
            padding: '0.5rem 1rem',
            background: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '0.25rem',
            cursor: 'pointer',
            height: 'fit-content'
          }}
        >
          Logout
        </button>
      </div>

      <div className="student-dashboard-cards">
        <Card title="Active Tickets" value={activeTickets.length} />
        <Card title="Pending" value={pendingTickets.length} />
        <Card title="Resolved" value={resolvedTickets.length} />
        <Card title="Urgent" value={urgentTickets.length} />
      </div>

      <div className="student-dashboard-actions">
        <button
          className="student-dashboard-button student-dashboard-button-primary"
          onClick={() => navigate('/student/raise-complaint')}
        >
          Raise New Complaint
        </button>
        <button
          className="student-dashboard-button student-dashboard-button-secondary"
          onClick={() => navigate('/student/my-tickets')}
        >
          View My Tickets
        </button>
      </div>

      {activeTickets.length > 0 && (
        <div className="student-dashboard-recent">
          <h3>Recent Active Tickets</h3>
          <div className="student-dashboard-ticket-list">
            {activeTickets.slice(0, 5).map((ticket) => (
              <div
                key={ticket.id}
                className="student-dashboard-ticket-item"
                onClick={() => navigate(`/student/ticket/${ticket.id}`)}
              >
                <div className="student-dashboard-ticket-info">
                  <span className="student-dashboard-ticket-id">{ticket.id}</span>
                  <span className="student-dashboard-ticket-title">{ticket.title}</span>
                </div>
                <div className="student-dashboard-ticket-meta">
                  <span className={`student-dashboard-ticket-priority priority-${ticket.priority.toLowerCase()}`}>
                    {ticket.priority}
                  </span>
                  <span className="student-dashboard-ticket-date">
                    {new Date(ticket.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

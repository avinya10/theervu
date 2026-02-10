import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Card } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import './AdminDashboard.css';

export function AdminDashboard() {
  const { user, tickets, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const totalUsers = 150; // Mock data
  const activeTickets = tickets.filter((t) => t.status !== 'Resolved' && t.status !== 'Closed');
  const resolvedToday = tickets.filter(
    (t) => t.status === 'Resolved' && new Date(t.updatedAt).toDateString() === new Date().toDateString()
  );
  const systemHealth = 'Healthy'; // Mock data

  const ticketsByStatus = {
    Pending: tickets.filter((t) => t.status === 'Pending').length,
    'In Progress': tickets.filter((t) => t.status === 'In Progress').length,
    'Awaiting Student': tickets.filter((t) => t.status === 'Awaiting Student').length,
    Resolved: tickets.filter((t) => t.status === 'Resolved').length,
    Closed: tickets.filter((t) => t.status === 'Closed').length,
  };

  const ticketsByPriority = {
    Urgent: tickets.filter((t) => t.priority === 'Urgent').length,
    High: tickets.filter((t) => t.priority === 'High').length,
    Medium: tickets.filter((t) => t.priority === 'Medium').length,
    Low: tickets.filter((t) => t.priority === 'Low').length,
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2>Admin Dashboard</h2>
          <p className="admin-dashboard-subtitle">System overview and statistics</p>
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

      <div className="admin-dashboard-cards">
        <Card title="Total Users" value={totalUsers} />
        <Card title="Active Tickets" value={activeTickets.length} />
        <Card title="Resolved Today" value={resolvedToday.length} />
        <Card title="System Health" value={systemHealth} />
      </div>

      <div className="admin-dashboard-grid">
        <div className="admin-dashboard-section">
          <h3>Tickets by Status</h3>
          <div className="admin-stats-list">
            {Object.entries(ticketsByStatus).map(([status, count]) => (
              <div key={status} className="admin-stat-item">
                <StatusBadge status={status as any} />
                <span className="admin-stat-value">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-dashboard-section">
          <h3>Tickets by Priority</h3>
          <div className="admin-stats-list">
            {Object.entries(ticketsByPriority).map(([priority, count]) => (
              <div key={priority} className="admin-stat-item">
                <span className={`admin-priority-badge priority-${priority.toLowerCase()}`}>
                  {priority}
                </span>
                <span className="admin-stat-value">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="admin-dashboard-section">
        <h3>Recent Tickets</h3>
        {tickets.length === 0 ? (
          <div className="admin-dashboard-empty">
            <p>No tickets found.</p>
          </div>
        ) : (
          <div className="admin-ticket-table">
            <table>
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {tickets.slice(0, 10).map((ticket) => (
                  <tr key={ticket.id}>
                    <td className="admin-ticket-id">{ticket.id}</td>
                    <td className="admin-ticket-title">{ticket.title}</td>
                    <td>{ticket.category}</td>
                    <td>
                      <span className={`admin-priority-badge priority-${ticket.priority.toLowerCase()}`}>
                        {ticket.priority}
                      </span>
                    </td>
                    <td>
                      <StatusBadge status={ticket.status} />
                    </td>
                    <td>{new Date(ticket.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

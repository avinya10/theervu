import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Card } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import type { TicketStatus } from '../types';
import './StaffDashboard.css';

export function StaffDashboard() {
  const { user, tickets, updateTicketStatus, addMessage, logout } = useApp();
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState<TicketStatus | 'All'>('All');
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);
  const [responseText, setResponseText] = useState('');

  const assignedTickets = tickets.filter(
    (t) => t.assignedTo === user?.email || !t.assignedTo
  );

  const pendingTickets = assignedTickets.filter((t) => t.status === 'Pending');

  const resolvedToday = assignedTickets.filter(
    (t) =>
      t.status === 'Resolved' &&
      new Date(t.updatedAt).toDateString() === new Date().toDateString()
  );

  const filteredTickets =
    statusFilter === 'All'
      ? assignedTickets
      : assignedTickets.filter((t) => t.status === statusFilter);

  const averageResponseTime =
    assignedTickets.length > 0
      ? Math.round(
          assignedTickets.reduce((acc, t) => {
            const created = new Date(t.createdAt).getTime();
            const updated = new Date(t.updatedAt).getTime();
            return acc + (updated - created) / (1000 * 60 * 60);
          }, 0) / assignedTickets.length
        )
      : 0;

  const getTicketAge = (createdAt: string) =>
    Math.floor((Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60 * 24));

  const getSLAStatus = (ticket: any) => {
    const age = getTicketAge(ticket.createdAt);
    const slaDays =
      ticket.priority === 'Urgent'
        ? 1
        : ticket.priority === 'High'
        ? 3
        : ticket.priority === 'Medium'
        ? 7
        : 14;

    if (age <= slaDays * 0.7) return { status: 'on-track', label: 'On Track' };
    if (age <= slaDays) return { status: 'near-sla', label: 'Near SLA' };
    return { status: 'breached', label: 'SLA Breached' };
  };

  const handleStatusUpdate = (ticketId: string, newStatus: TicketStatus) => {
    updateTicketStatus(ticketId, newStatus);
  };

  const handleSendResponse = (ticketId: string) => {
    if (!responseText.trim() || !user) return;

    addMessage(ticketId, {
      senderRole: user.role,
      senderName: user.name,
      message: responseText.trim(),
    });

    setResponseText('');
    setSelectedTicket(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <motion.div className="staff-dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      
      {/* 🔹 HEADER */}
      <div className="staff-dashboard-top">
        <div>
          <h2>Support Staff Dashboard</h2>
          <p className="staff-dashboard-subtitle">
            Manage assigned tickets and respond to students
          </p>
        </div>

        {/* 🔹 TOP RIGHT BUTTONS */}
        <div className="staff-dashboard-actions">
          <button
            className="staff-profile-btn"
            onClick={() => navigate('/staff/profile')}
          >
            Profile
          </button>
          <button
            className="staff-logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      {/* 🔹 STATS */}
      <div className="staff-dashboard-cards">
        <Card title="Assigned Tickets" value={assignedTickets.length} />
        <Card title="Pending Responses" value={pendingTickets.length} />
        <Card title="Resolved Today" value={resolvedToday.length} />
        <Card title="Avg Response Time" value={`${averageResponseTime}h`} />
      </div>

      {/* 🔹 FILTER */}
      <div className="staff-dashboard-filters">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as TicketStatus | 'All')}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Awaiting Student">Awaiting Student</option>
          <option value="Resolved">Resolved</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      {/* 🔹 TICKETS */}
      <div className="staff-dashboard-tickets">
        <h3>Tickets ({filteredTickets.length})</h3>

        {filteredTickets.map((ticket) => {
          const slaInfo = getSLAStatus(ticket);
          const age = getTicketAge(ticket.createdAt);

          return (
            <div key={ticket.id} className="staff-ticket-item">
              <div className="staff-ticket-main">
                <div className="staff-ticket-header">
                  <span>{ticket.id}</span>
                  <StatusBadge status={ticket.status} />
                  <span>{slaInfo.label}</span>
                </div>

                <h4>{ticket.title}</h4>
                <p>{ticket.description}</p>

                <div className="staff-ticket-meta">
                  <span>{ticket.category}</span>
                  <span>{ticket.issueCategory}</span>
                  <span>{ticket.priority}</span>
                  <span>{age} days ago</span>
                </div>
              </div>

              <div className="staff-ticket-actions">
                <select
                  value={ticket.status}
                  onChange={(e) =>
                    handleStatusUpdate(ticket.id, e.target.value as TicketStatus)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Awaiting Student">Awaiting Student</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>

                <button onClick={() => navigate(`/staff/ticket/${ticket.id}`)}>
                  View Details
                </button>

                <button
                  onClick={() =>
                    setSelectedTicket(selectedTicket === ticket.id ? null : ticket.id)
                  }
                >
                  {selectedTicket === ticket.id ? 'Cancel' : 'Respond'}
                </button>
              </div>

              {selectedTicket === ticket.id && (
                <div className="staff-response-section">
                  <textarea
                    value={responseText}
                    onChange={(e) => setResponseText(e.target.value)}
                    placeholder="Type your response..."
                  />
                  <button
                    onClick={() => handleSendResponse(ticket.id)}
                    disabled={!responseText.trim()}
                  >
                    Send Response
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

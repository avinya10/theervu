import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import type { TicketStatus } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import './MyTickets.css';

export function MyTickets() {
  const { user, tickets } = useApp();
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<TicketStatus | 'All'>('All');
  const [sortBy, setSortBy] = useState<'date' | 'priority'>('date');

  const userTickets = useMemo(() => {
    let filtered = tickets.filter((t) => t.createdBy === user?.email);

    if (statusFilter !== 'All') {
      filtered = filtered.filter((t) => t.status === statusFilter);
    }

    filtered = [...filtered].sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else {
        const priorityOrder: Record<string, number> = { Urgent: 4, High: 3, Medium: 2, Low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }
    });

    return filtered;
  }, [tickets, user?.email, statusFilter, sortBy]);

  const getPriorityClass = (priority: string) => {
    return `priority-${priority.toLowerCase()}`;
  };

  const getTicketAge = (createdAt: string) => {
    const days = Math.floor((Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  return (
    <div className="my-tickets-container">
      <div className="my-tickets-header">
        <h2>My Tickets</h2>
        <div className="my-tickets-filters">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as TicketStatus | 'All')}
            className="my-tickets-filter"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Awaiting Student">Awaiting Student</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'date' | 'priority')}
            className="my-tickets-filter"
          >
            <option value="date">Sort by Date</option>
            <option value="priority">Sort by Priority</option>
          </select>
        </div>
      </div>

      {userTickets.length === 0 ? (
        <div className="my-tickets-empty">
          <p>No tickets found.</p>
          <button
            className="my-tickets-raise-button"
            onClick={() => navigate('/student/raise-complaint')}
          >
            Raise New Complaint
          </button>
        </div>
      ) : (
        <div className="my-tickets-list">
          {userTickets.map((ticket) => (
            <div
              key={ticket.id}
              className="my-tickets-item"
              onClick={() => navigate(`/student/ticket/${ticket.id}`)}
            >
              <div className="my-tickets-item-main">
                <div className="my-tickets-item-header">
                  <span className="my-tickets-item-id">{ticket.id}</span>
                  <StatusBadge status={ticket.status} />
                </div>
                <h3 className="my-tickets-item-title">{ticket.title}</h3>
                <p className="my-tickets-item-description">{ticket.description}</p>
                <div className="my-tickets-item-meta">
                  <span className="my-tickets-item-category">{ticket.category}</span>
                  <span className={`my-tickets-item-priority ${getPriorityClass(ticket.priority)}`}>
                    {ticket.priority}
                  </span>
                </div>
              </div>
              <div className="my-tickets-item-side">
                <div className="my-tickets-item-date">
                  <div className="my-tickets-item-date-label">Created</div>
                  <div className="my-tickets-item-date-value">
                    {new Date(ticket.createdAt).toLocaleDateString()}
                  </div>
                  <div className="my-tickets-item-age">{getTicketAge(ticket.createdAt)}</div>
                </div>
                <div className="my-tickets-item-updated">
                  <div className="my-tickets-item-date-label">Last Updated</div>
                  <div className="my-tickets-item-date-value">
                    {new Date(ticket.updatedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

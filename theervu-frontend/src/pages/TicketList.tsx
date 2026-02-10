import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import type { TicketStatus, Ticket } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import './TicketList.css';

interface TicketListProps {
  role: 'Support Staff' | 'Admin';
}

export function TicketList({ role }: TicketListProps) {
  const { tickets } = useApp();
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<TicketStatus | 'All'>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'date' | 'priority'>('date');

  const filteredTickets = useMemo(() => {
    let filtered = tickets;

    if (statusFilter !== 'All') {
      filtered = filtered.filter((t) => t.status === statusFilter);
    }

    if (categoryFilter !== 'All') {
      filtered = filtered.filter((t) => t.category === categoryFilter);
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
  }, [tickets, statusFilter, categoryFilter, sortBy]);

  const getTicketAge = (createdAt: string) => {
    const days = Math.floor((Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  const getSLAStatus = (ticket: Ticket) => {
    const age = Math.floor((Date.now() - new Date(ticket.createdAt).getTime()) / (1000 * 60 * 60 * 24));
    const slaDays = ticket.priority === 'Urgent' ? 1 : ticket.priority === 'High' ? 3 : ticket.priority === 'Medium' ? 7 : 14;
    
    if (age <= slaDays * 0.7) return 'on-track';
    if (age <= slaDays) return 'near-sla';
    return 'breached';
  };

  const categories = ['All', ...Array.from(new Set(tickets.map(t => t.category)))];

  return (
    <div className="ticket-list-container">
      <div className="ticket-list-header">
        <h2>{role === 'Admin' ? 'All Tickets' : 'Assigned Tickets'}</h2>
        <div className="ticket-list-filters">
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
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'date' | 'priority')}
          >
            <option value="date">Sort by Date</option>
            <option value="priority">Sort by Priority</option>
          </select>
        </div>
      </div>

      <div className="ticket-list">
        {filteredTickets.map((ticket) => (
          <div
            key={ticket.id}
            className="ticket-list-item"
            onClick={() => {
              const base = role === 'Support Staff' ? '/staff' : role === 'Admin' ? '/admin' : `/${role.toLowerCase().replace(' ', '')}`;
              navigate(`${base}/ticket/${ticket.id}`);
            }}
          >
            <div className="ticket-list-info">
              <div className="ticket-list-id">{ticket.id}</div>
              <div className="ticket-list-title">{ticket.title}</div>
              <div className="ticket-list-meta">
                <span className="ticket-list-category">{ticket.category}</span>
                <span className={`ticket-list-priority priority-${ticket.priority.toLowerCase()}`}>
                  {ticket.priority}
                </span>
                <span className="ticket-list-age">{getTicketAge(ticket.createdAt)}</span>
              </div>
            </div>
            <div className="ticket-list-status">
              <StatusBadge status={ticket.status} />
              <div className={`ticket-list-sla sla-${getSLAStatus(ticket)}`}>
                SLA: {getSLAStatus(ticket).replace('-', ' ')}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
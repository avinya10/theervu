import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import type { TicketStatus } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import './TicketDetails.css';

export function TicketDetails() {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const { user, tickets, updateTicketStatus, addMessage } = useApp();

  const [responseText, setResponseText] = useState('');
  const [newStatus, setNewStatus] = useState<TicketStatus>('Pending');

  const ticket = tickets.find(t => t.id === ticketId);

  if (!ticket) {
    return (
      <div className="ticket-details-container">
        <h2>Ticket not found</h2>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  const canRespond = user?.role !== 'Student';
  const canUpdateStatus = user?.role !== 'Student';

  const getTicketAge = () =>
    Math.floor((Date.now() - new Date(ticket.createdAt).getTime()) / (1000 * 60 * 60 * 24));

  const getSLAStatus = () => {
    const age = getTicketAge();
    const sla =
      ticket.priority === 'Urgent' ? 1 :
      ticket.priority === 'High' ? 3 :
      ticket.priority === 'Medium' ? 7 : 14;

    if (age <= sla * 0.7) return { label: 'On Track', color: 'green' };
    if (age <= sla) return { label: 'Near SLA', color: 'amber' };
    return { label: 'SLA Breached', color: 'red' };
  };

  const sla = getSLAStatus();

  const handleSendResponse = () => {
    if (!responseText.trim() || !user) return;

    addMessage(ticket.id, {
      senderName: user.name,
      senderRole: user.role,
      message: responseText,
      timestamp: new Date().toISOString(),
    });

    setResponseText('');
  };

  const handleStatusUpdate = () => {
    if (newStatus !== ticket.status) {
      updateTicketStatus(ticket.id, newStatus);
    }
  };

  return (
    <motion.div
      className="ticket-details-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="ticket-details-header">
        <button onClick={() => navigate(-1)}>← Back</button>
        <h2>Ticket Details</h2>
      </div>

      {/* SUMMARY */}
      <div className="ticket-details-card">
        <div><strong>ID:</strong> {ticket.id}</div>
        <div><strong>Status:</strong> <StatusBadge status={ticket.status} /></div>
        <div><strong>Priority:</strong> {ticket.priority}</div>
        <div><strong>Department:</strong> {ticket.category}</div>
        <div><strong>Issue:</strong> {ticket.issueCategory}</div>
        <div><strong>Ticket Age:</strong> {getTicketAge()} days</div>
        <div className={`sla ${sla.color}`}>
          <strong>SLA:</strong> {sla.label}
        </div>
      </div>

      {/* DESCRIPTION */}
      <div className="ticket-details-section">
        <h3>Description (Student Input)</h3>
        <p>{ticket.description}</p>
      </div>

      {/* CONVERSATION */}
      <div className="ticket-details-section">
        <h3>Conversation</h3>

        {ticket.messages.length === 0 && <p>No responses yet.</p>}

        {ticket.messages.map((msg, index) => (
          <div key={index} className={`message ${msg.senderRole}`}>
            <div className="message-meta">
              <strong>{msg.senderName}</strong> · {msg.senderRole}
            </div>
            <div className="message-text">{msg.message}</div>
          </div>
        ))}
      </div>

      {/* RESPOND */}
      {canRespond && (
        <div className="ticket-details-section">
          <h3>Add Response</h3>
          <textarea
            value={responseText}
            onChange={e => setResponseText(e.target.value)}
            placeholder="Type response..."
            rows={4}
          />
          <button onClick={handleSendResponse}>Send</button>
        </div>
      )}

      {/* UPDATE STATUS */}
      {canUpdateStatus && (
        <div className="ticket-details-section">
          <h3>Update Status</h3>
          <select value={newStatus} onChange={e => setNewStatus(e.target.value as TicketStatus)}>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Awaiting Student">Awaiting Student</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
          <button onClick={handleStatusUpdate}>Update</button>
        </div>
      )}
    </motion.div>
  );
}

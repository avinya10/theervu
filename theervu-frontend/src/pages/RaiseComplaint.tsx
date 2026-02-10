import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import type { Category, Priority, IssueCategory } from '../types';
import './RaiseComplaint.css';

export function RaiseComplaint() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('Academics');
  const [issueCategory, setIssueCategory] = useState<IssueCategory>('Academic');
  const [priority, setPriority] = useState<Priority>('Medium');
  const [description, setDescription] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const { createTicket, user } = useApp();
  const navigate = useNavigate();

  const getFAQSuggestions = () => {
    const suggestions: Record<string, string[]> = {
      'IT-Technical': [
        'Check if your device is connected to the correct WiFi network',
        'Try restarting your device and router',
        'Clear browser cache and cookies',
        'Contact IT support at extension 1234'
      ],
      'Finance-Financial': [
        'Ensure your payment method is valid and has sufficient funds',
        'Check if the payment gateway is accepting your card type',
        'Contact Finance department at finance@university.edu',
        'Visit the Finance office during working hours'
      ],
      'Exams-Administrative': [
        'Check the exam schedule on the university portal',
        'Contact your department coordinator',
        'Visit the exam cell office',
        'Check for any announcements on the notice board'
      ],
      'Hostel-Administrative': [
        'Contact your hostel warden',
        'Check hostel rules and regulations',
        'Submit request through hostel management system',
        'Visit hostel office during working hours'
      ]
    };

    const key = `${category}-${issueCategory}`;
    return suggestions[key] || [
      'Please provide detailed information about your issue',
      'Include any error messages you encountered',
      'Mention when the issue started occurring',
      'Contact the relevant department directly if urgent'
    ];
  };

  const faqSuggestions = getFAQSuggestions();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Please enter a complaint title');
      return;
    }

    if (!description.trim()) {
      setError('Please enter a detailed description');
      return;
    }

    if (!user) {
      setError('You must be logged in to raise a complaint');
      return;
    }

    createTicket({
      title: title.trim(),
      category,
      issueCategory,
      priority,
      description: description.trim(),
      createdBy: user.email,
      createdByName: isAnonymous ? 'Anonymous' : user.name,
      isAnonymous,
    });

    setSuccess(true);
    setTimeout(() => {
      navigate('/student/my-tickets');
    }, 1500);
  };

  return (
    <div className="raise-complaint-container">
      <div className="raise-complaint-card">
        <h2 className="raise-complaint-title">Raise New Complaint</h2>
        
        {error && <div className="raise-complaint-error">{error}</div>}
        {success && (
          <div className="raise-complaint-success">
            Complaint submitted successfully! Redirecting...
          </div>
        )}

        <form onSubmit={handleSubmit} className="raise-complaint-form">
          <div className="raise-complaint-field">
            <label htmlFor="title">Complaint Title *</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a brief title for your complaint"
              required
            />
          </div>

          <div className="raise-complaint-row">
            <div className="raise-complaint-field">
              <label htmlFor="category">Department *</label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                required
              >
                <option value="Exams">Exams</option>
                <option value="Hostel">Hostel</option>
                <option value="IT">IT</option>
                <option value="Finance">Finance</option>
                <option value="Academics">Academics</option>
              </select>
            </div>

            <div className="raise-complaint-field">
              <label htmlFor="issueCategory">Issue Category *</label>
              <select
                id="issueCategory"
                value={issueCategory}
                onChange={(e) => setIssueCategory(e.target.value as IssueCategory)}
                required
              >
                <option value="Academic">Academic</option>
                <option value="Administrative">Administrative</option>
                <option value="Technical">Technical</option>
                <option value="Financial">Financial</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="raise-complaint-field">
              <label htmlFor="priority">Priority *</label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                required
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>
          </div>

          <div className="raise-complaint-field">
            <label htmlFor="description">Detailed Description *</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide a detailed description of your complaint..."
              rows={6}
              required
            />
          </div>

          <div className="raise-complaint-faq">
            <h3>💡 Suggested Solutions</h3>
            <ul>
              {faqSuggestions.map((suggestion, index) => {
                return <li key={index}>{suggestion}</li>;
              })}
            </ul>
            <p className="raise-complaint-faq-note">
              These are common solutions for similar issues. If none apply, please provide more details in your description.
            </p>
          </div>

          <div className="raise-complaint-field">
            <label htmlFor="attachment">Attachment (Optional)</label>
            <div className="raise-complaint-attachment">
              <input
                type="file"
                id="attachment"
                disabled
                style={{ display: 'none' }}
              />
              <label htmlFor="attachment" className="raise-complaint-attachment-label">
                Choose File
              </label>
              <span className="raise-complaint-attachment-text">No file chosen</span>
            </div>
            <small className="raise-complaint-hint">File upload functionality coming soon</small>
          </div>

          <div className="raise-complaint-field">
            <label className="raise-complaint-checkbox-label">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
              />
              Submit anonymously (your identity will be hidden from staff)
            </label>
          </div>

          <div className="raise-complaint-actions">
            <button type="button" onClick={() => navigate('/student/dashboard')} className="raise-complaint-cancel">
              Cancel
            </button>
            <button type="submit" className="raise-complaint-submit">
              Submit Complaint
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

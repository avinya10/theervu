import { createContext, useContext, useState, useEffect } from 'react';
import type { User, Ticket, TicketStatus, TicketMessage, Role } from '../types';
import type { ReactNode } from 'react';

interface AppContextType {
  user: User | null;
  tickets: Ticket[];
  login: (email: string, _password: string, role: Role, name: string) => void;
  logout: () => void;
  createTicket: (ticket: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt' | 'messages' | 'status'>) => void;
  updateTicketStatus: (ticketId: string, status: TicketStatus) => void;
  addMessage: (ticketId: string, message: Omit<TicketMessage, 'id' | 'timestamp'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USER: 'theervu_user',
  TICKETS: 'theervu_tickets',
};

// Mock initial tickets
const getInitialTickets = (): Ticket[] => {
  try {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEYS.TICKETS);
      if (stored) {
        return JSON.parse(stored);
      }
    }
  } catch (error) {
    console.error('Error reading from localStorage:', error);
  }
  
  // Return some sample tickets
  return [
    {
      id: 'TKT-001',
      title: 'Hostel WiFi Issue',
      category: 'IT',
      issueCategory: 'Technical',
      priority: 'High',
      description: 'WiFi connection is very slow in the hostel building.',
      status: 'In Progress',
      createdBy: 'student1@example.com',
      createdByName: 'John Doe',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      messages: [
        {
          id: 'msg-1',
          senderRole: 'Student',
          senderName: 'John Doe',
          message: 'WiFi connection is very slow in the hostel building.',
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: 'msg-2',
          senderRole: 'Support Staff',
          senderName: 'IT Support',
          message: 'We are looking into this issue. Will update you soon.',
          timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ],
      assignedTo: 'staff1@example.com',
    },
    {
      id: 'TKT-002',
      title: 'Exam Hall Allocation',
      category: 'Exams',
      issueCategory: 'Administrative',
      priority: 'Urgent',
      description: 'Need clarification on exam hall allocation for upcoming exams.',
      status: 'Pending',
      createdBy: 'student2@example.com',
      createdByName: 'Jane Smith',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      messages: [
        {
          id: 'msg-3',
          senderRole: 'Student',
          senderName: 'Jane Smith',
          message: 'Need clarification on exam hall allocation for upcoming exams.',
          timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ],
    },
    {
      id: 'TKT-003',
      title: 'Fee Payment Issue',
      category: 'Finance',
      issueCategory: 'Financial',
      priority: 'Medium',
      description: 'Payment gateway not accepting my card for fee payment.',
      status: 'Resolved',
      createdBy: 'student3@example.com',
      createdByName: 'Bob Wilson',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      messages: [
        {
          id: 'msg-4',
          senderRole: 'Student',
          senderName: 'Bob Wilson',
          message: 'Payment gateway not accepting my card for fee payment.',
          timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: 'msg-5',
          senderRole: 'Support Staff',
          senderName: 'Finance Team',
          message: 'Issue has been resolved. Please try again with your card.',
          timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ],
      assignedTo: 'staff2@example.com',
    },
  ];
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem(STORAGE_KEYS.USER);
        return stored ? JSON.parse(stored) : null;
      }
      return null;
    } catch (error) {
      console.error('Error reading user from localStorage:', error);
      return null;
    }
  });

  const [tickets, setTickets] = useState<Ticket[]>(() => {
    try {
      return getInitialTickets();
    } catch (error) {
      console.error('Error initializing tickets:', error);
      return [];
    }
  });

  // Persist tickets to localStorage whenever they change
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(tickets));
      }
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [tickets]);

  const login = (email: string, _password: string, role: Role, name: string) => {
    const newUser: User = { email, role, name };
    setUser(newUser);
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser));
      }
    } catch (error) {
      console.error('Error saving user to localStorage:', error);
    }
  };

  const logout = () => {
    setUser(null);
    try {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    } catch (error) {
      console.error('Error removing user from localStorage:', error);
    }
  };

  const createTicket = (ticketData: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt' | 'messages' | 'status'>) => {
    const now = new Date().toISOString();
    const ticketId = `TKT-${String(tickets.length + 1).padStart(3, '0')}`;
    
    const newTicket: Ticket = {
      ...ticketData,
      id: ticketId,
      status: 'Pending',
      createdAt: now,
      updatedAt: now,
      messages: [
        {
          id: `msg-${Date.now()}`,
          senderRole: 'Student',
          senderName: ticketData.createdByName,
          message: ticketData.description,
          timestamp: now,
        },
      ],
    };

    setTickets((prev) => [...prev, newTicket]);
  };

  const updateTicketStatus = (ticketId: string, status: TicketStatus) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, status, updatedAt: new Date().toISOString() }
          : ticket
      )
    );
  };

  const addMessage = (ticketId: string, messageData: Omit<TicketMessage, 'id' | 'timestamp'>) => {
    const newMessage: TicketMessage = {
      ...messageData,
      id: `msg-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };

    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === ticketId
          ? {
              ...ticket,
              messages: [...ticket.messages, newMessage],
              updatedAt: new Date().toISOString(),
            }
          : ticket
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        tickets,
        login,
        logout,
        createTicket,
        updateTicketStatus,
        addMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

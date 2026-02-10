export type Role = 'Student' | 'Support Staff' | 'Admin';

export type TicketStatus = 'Pending' | 'In Progress' | 'Awaiting Student' | 'Resolved' | 'Closed';

export type Priority = 'Low' | 'Medium' | 'High' | 'Urgent';

export type Category = 'Exams' | 'Hostel' | 'IT' | 'Finance' | 'Academics';

export type IssueCategory = 'Academic' | 'Administrative' | 'Technical' | 'Financial' | 'Other';

export interface User {
  email: string;
  name: string;
  role: Role;
}

export interface TicketMessage {
  id: string;
  senderRole: Role;
  senderName: string;
  message: string;
  timestamp: string;
}

export interface Ticket {
  id: string;
  title: string;
  category: Category;
  issueCategory: IssueCategory;
  priority: Priority;
  description: string;
  status: TicketStatus;
  createdBy: string; // user email
  createdByName: string;
  createdAt: string;
  updatedAt: string;
  messages: TicketMessage[];
  assignedTo?: string; // staff email
  expectedResolutionTime?: string;
  isAnonymous?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'student';
  groupId?: string;
  createdAt: Date;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  studentIds: string[];
  createdAt: Date;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  groupIds: string[];
  maxPoints: number;
  createdBy: string;
  createdAt: Date;
  attachments?: string[];
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  content: string;
  attachments?: string[];
  submittedAt: Date;
  grade?: number;
  feedback?: string;
  status: 'submitted' | 'graded' | 'late';
}

export interface AppState {
  currentUser: User | null;
  users: User[];
  groups: Group[];
  assignments: Assignment[];
  submissions: Submission[];
}
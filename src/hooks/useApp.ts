import { useState, useEffect } from 'react';
import { User, Group, Assignment, Submission, AppState } from '../types';

const initialUsers: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@school.edu', role: 'admin', createdAt: new Date('2024-01-01') },
  { id: '2', name: 'John Smith', email: 'john@student.edu', role: 'student', groupId: '1', createdAt: new Date('2024-01-10') },
  { id: '3', name: 'Sarah Johnson', email: 'sarah@student.edu', role: 'student', groupId: '1', createdAt: new Date('2024-01-10') },
  { id: '4', name: 'Mike Davis', email: 'mike@student.edu', role: 'student', groupId: '2', createdAt: new Date('2024-01-10') },
  { id: '5', name: 'Emily Brown', email: 'emily@student.edu', role: 'student', groupId: '2', createdAt: new Date('2024-01-10') },
];

const initialGroups: Group[] = [
  {
    id: '1',
    name: 'CS 101 - Section A',
    description: 'Introduction to Computer Science - Morning Section',
    studentIds: ['2', '3'],
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'CS 101 - Section B',
    description: 'Introduction to Computer Science - Afternoon Section',
    studentIds: ['4', '5'],
    createdAt: new Date('2024-01-15'),
  },
];

const initialAssignments: Assignment[] = [
  {
    id: '1',
    title: 'Hello World Program',
    description: 'Create a simple Hello World program in your preferred programming language. Include comments explaining your code and demonstrate understanding of basic syntax.',
    dueDate: new Date('2024-02-15'),
    groupIds: ['1', '2'],
    maxPoints: 100,
    createdBy: '1',
    createdAt: new Date('2024-01-20'),
  },
  {
    id: '2',
    title: 'Data Structures Quiz',
    description: 'Complete the online quiz covering arrays, linked lists, and basic algorithms. This quiz tests your understanding of fundamental data structures.',
    dueDate: new Date('2024-02-20'),
    groupIds: ['1'],
    maxPoints: 50,
    createdBy: '1',
    createdAt: new Date('2024-01-25'),
  },
  {
    id: '3',
    title: 'Algorithm Analysis',
    description: 'Analyze the time and space complexity of various sorting algorithms. Provide detailed explanations and examples.',
    dueDate: new Date('2024-03-01'),
    groupIds: ['2'],
    maxPoints: 75,
    createdBy: '1',
    createdAt: new Date('2024-02-01'),
  },
];

const initialSubmissions: Submission[] = [
  {
    id: '1',
    assignmentId: '1',
    studentId: '2',
    content: 'Here is my Hello World program in Python:\n\n```python\n# This is a simple Hello World program\nprint("Hello, World!")\n```\n\nThis program outputs the classic greeting message to demonstrate basic Python syntax.',
    attachments: ['hello_world.py'],
    submittedAt: new Date('2024-02-10'),
    grade: 95,
    feedback: 'Excellent work! Clean code with good comments. Well done on explaining the syntax.',
    status: 'graded',
  },
  {
    id: '2',
    assignmentId: '2',
    studentId: '3',
    content: 'I have completed the data structures quiz. Here are my answers and explanations for each question...',
    submittedAt: new Date('2024-02-18'),
    grade: 42,
    feedback: 'Good understanding of arrays, but need to review linked list concepts.',
    status: 'graded',
  },
  {
    id: '3',
    assignmentId: '1',
    studentId: '4',
    content: 'My Hello World implementation in JavaScript:\n\n```javascript\n// Hello World in JavaScript\nconsole.log("Hello, World!");\n```',
    attachments: ['hello.js'],
    submittedAt: new Date('2024-02-12'),
    status: 'submitted',
  },
];

export const useApp = () => {
  const [state, setState] = useState<AppState>(() => {
    // Load from localStorage if available
    const saved = localStorage.getItem('assignmentTrackerState');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Convert date strings back to Date objects
        return {
          ...parsed,
          users: parsed.users.map((u: any) => ({
            ...u,
            createdAt: new Date(u.createdAt),
          })),
          assignments: parsed.assignments.map((a: any) => ({
            ...a,
            dueDate: new Date(a.dueDate),
            createdAt: new Date(a.createdAt),
          })),
          submissions: parsed.submissions.map((s: any) => ({
            ...s,
            submittedAt: new Date(s.submittedAt),
          })),
          groups: parsed.groups.map((g: any) => ({
            ...g,
            createdAt: new Date(g.createdAt),
          })),
        };
      } catch (error) {
        console.error('Error loading saved state:', error);
      }
    }
    
    return {
      currentUser: null,
      users: initialUsers,
      groups: initialGroups,
      assignments: initialAssignments,
      submissions: initialSubmissions,
    };
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('assignmentTrackerState', JSON.stringify(state));
  }, [state]);

  const register = (name: string, email: string, password: string, role: 'admin' | 'student' = 'student'): boolean => {
    // Check if user already exists
    const existingUser = state.users.find(u => u.email === email);
    if (existingUser) {
      return false; // User already exists
    }

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role,
      createdAt: new Date(),
    };

    setState(prev => ({
      ...prev,
      users: [...prev.users, newUser],
    }));

    return true;
  };

  const login = (email: string, password: string): boolean => {
    const user = state.users.find(u => u.email === email);
    if (user && password === 'password') { // Simple password check for demo
      setState(prev => ({ ...prev, currentUser: user }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setState(prev => ({ ...prev, currentUser: null }));
  };

  const createGroup = (name: string, description: string) => {
    const newGroup: Group = {
      id: Date.now().toString(),
      name,
      description,
      studentIds: [],
      createdAt: new Date(),
    };
    setState(prev => ({
      ...prev,
      groups: [...prev.groups, newGroup],
    }));
  };

  const addStudentToGroup = (studentId: string, groupId: string) => {
    setState(prev => ({
      ...prev,
      groups: prev.groups.map(group =>
        group.id === groupId
          ? { ...group, studentIds: [...group.studentIds.filter(id => id !== studentId), studentId] }
          : { ...group, studentIds: group.studentIds.filter(id => id !== studentId) }
      ),
      users: prev.users.map(user =>
        user.id === studentId ? { ...user, groupId } : user
      ),
    }));
  };

  const removeStudentFromGroup = (studentId: string, groupId: string) => {
    setState(prev => ({
      ...prev,
      groups: prev.groups.map(group =>
        group.id === groupId
          ? { ...group, studentIds: group.studentIds.filter(id => id !== studentId) }
          : group
      ),
      users: prev.users.map(user =>
        user.id === studentId ? { ...user, groupId: undefined } : user
      ),
    }));
  };

  const createAssignment = (assignment: Omit<Assignment, 'id' | 'createdAt' | 'createdBy'>) => {
    if (!state.currentUser) return;
    
    const newAssignment: Assignment = {
      ...assignment,
      id: Date.now().toString(),
      createdAt: new Date(),
      createdBy: state.currentUser.id,
    };
    setState(prev => ({
      ...prev,
      assignments: [...prev.assignments, newAssignment],
    }));
  };

  const updateAssignment = (assignmentId: string, updates: Partial<Assignment>) => {
    setState(prev => ({
      ...prev,
      assignments: prev.assignments.map(assignment =>
        assignment.id === assignmentId
          ? { ...assignment, ...updates }
          : assignment
      ),
    }));
  };

  const deleteAssignment = (assignmentId: string) => {
    setState(prev => ({
      ...prev,
      assignments: prev.assignments.filter(a => a.id !== assignmentId),
      submissions: prev.submissions.filter(s => s.assignmentId !== assignmentId),
    }));
  };

  const submitAssignment = (assignmentId: string, content: string, attachments?: string[]) => {
    if (!state.currentUser) return;

    // Check if student already submitted this assignment
    const existingSubmission = state.submissions.find(
      s => s.assignmentId === assignmentId && s.studentId === state.currentUser!.id
    );

    if (existingSubmission) {
      // Update existing submission
      setState(prev => ({
        ...prev,
        submissions: prev.submissions.map(sub =>
          sub.id === existingSubmission.id
            ? { 
                ...sub, 
                content, 
                attachments, 
                submittedAt: new Date(),
                status: 'submitted' as const,
                grade: undefined,
                feedback: undefined
              }
            : sub
        ),
      }));
    } else {
      // Create new submission
      const newSubmission: Submission = {
        id: Date.now().toString(),
        assignmentId,
        studentId: state.currentUser.id,
        content,
        attachments,
        submittedAt: new Date(),
        status: 'submitted',
      };
      setState(prev => ({
        ...prev,
        submissions: [...prev.submissions, newSubmission],
      }));
    }
  };

  const gradeSubmission = (submissionId: string, grade: number, feedback: string) => {
    setState(prev => ({
      ...prev,
      submissions: prev.submissions.map(sub =>
        sub.id === submissionId
          ? { ...sub, grade, feedback, status: 'graded' as const }
          : sub
      ),
    }));
  };

  const deleteSubmission = (submissionId: string) => {
    setState(prev => ({
      ...prev,
      submissions: prev.submissions.filter(s => s.id !== submissionId),
    }));
  };

  return {
    ...state,
    register,
    login,
    logout,
    createGroup,
    addStudentToGroup,
    removeStudentFromGroup,
    createAssignment,
    updateAssignment,
    deleteAssignment,
    submitAssignment,
    gradeSubmission,
    deleteSubmission,
  };
};
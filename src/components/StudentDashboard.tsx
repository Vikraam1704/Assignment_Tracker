import React, { useState } from 'react';
import { Calendar, FileText, Clock, CheckCircle, AlertCircle, TrendingUp, Target, BookOpen } from 'lucide-react';
import { User, Group, Assignment, Submission } from '../types';
import { AssignmentCard } from './AssignmentCard';
import { SubmissionModal } from './SubmissionModal';
import { ViewSubmissionsModal } from './ViewSubmissionsModal';

interface StudentDashboardProps {
  user: User;
  users: User[];
  groups: Group[];
  assignments: Assignment[];
  submissions: Submission[];
  onSubmitAssignment: (assignmentId: string, content: string, attachments?: string[]) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  user,
  users,
  groups,
  assignments,
  submissions,
  onSubmitAssignment,
}) => {
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [viewSubmissionAssignment, setViewSubmissionAssignment] = useState<Assignment | null>(null);
  const [activeTab, setActiveTab] = useState<'assignments' | 'submitted' | 'graded'>('assignments');

  const userGroup = groups.find(g => g.id === user.groupId);
  const userAssignments = assignments.filter(a => 
    a.groupIds.includes(user.groupId || '')
  );

  const userSubmissions = submissions.filter(s => s.studentId === user.id);
  const submittedAssignmentIds = userSubmissions.map(s => s.assignmentId);

  const pendingAssignments = userAssignments.filter(a => 
    !submittedAssignmentIds.includes(a.id)
  );

  const submittedAssignments = userAssignments.filter(a => 
    submittedAssignmentIds.includes(a.id)
  );

  const gradedSubmissions = userSubmissions.filter(s => s.status === 'graded');

  const upcomingDeadlines = pendingAssignments
    .filter(a => new Date(a.dueDate) > new Date())
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 3);

  const averageGrade = gradedSubmissions.length > 0
    ? Math.round(gradedSubmissions.reduce((sum, s) => sum + (s.grade || 0), 0) / gradedSubmissions.length)
    : 0;

  const tabs = [
    { id: 'assignments', label: 'Pending Assignments', icon: Clock },
    { id: 'submitted', label: 'Submitted', icon: CheckCircle },
    { id: 'graded', label: 'Graded', icon: FileText },
  ];

  const handleViewSubmission = (assignment: Assignment) => {
    setViewSubmissionAssignment(assignment);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold mb-1">
                Welcome back, {user.name}! 👋
              </h1>
              <p className="text-blue-100">
                {userGroup ? `You're enrolled in ${userGroup.name}` : 'No group assigned'}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: FileText, label: 'Total Assignments', value: userAssignments.length, color: 'blue', bgGradient: 'from-blue-500 to-blue-600' },
            { icon: Clock, label: 'Pending', value: pendingAssignments.length, color: 'orange', bgGradient: 'from-orange-500 to-orange-600' },
            { icon: CheckCircle, label: 'Submitted', value: submittedAssignments.length, color: 'green', bgGradient: 'from-green-500 to-green-600' },
            { icon: Target, label: 'Average Grade', value: averageGrade > 0 ? `${averageGrade}%` : '-', color: 'purple', bgGradient: 'from-purple-500 to-purple-600' },
          ].map((stat, index) => (
            <div key={index} className="group bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl hover:scale-105 transition-all duration-300">
              <div className="flex items-center">
                <div className={`flex-shrink-0 p-3 rounded-xl bg-gradient-to-br ${stat.bgGradient} shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Deadlines */}
        {upcomingDeadlines.length > 0 && (
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border border-yellow-200 dark:border-yellow-800 rounded-2xl p-6 mb-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-yellow-500 rounded-lg">
                <AlertCircle className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-yellow-800 dark:text-yellow-300">Upcoming Deadlines</h3>
            </div>
            <div className="space-y-3">
              {upcomingDeadlines.map(assignment => (
                <div key={assignment.id} className="flex items-center justify-between bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{assignment.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Due: {new Date(assignment.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedAssignment(assignment)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 text-sm font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    Submit
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-1 bg-white dark:bg-gray-800 p-1 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as any)}
                className={`flex items-center gap-2 py-3 px-4 rounded-lg font-medium text-sm transition-all duration-200 ${
                  activeTab === id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {activeTab === 'assignments' && pendingAssignments.map(assignment => (
            <AssignmentCard
              key={assignment.id}
              assignment={assignment}
              submissions={[]}
              groups={groups}
              isAdmin={false}
              onSubmit={() => setSelectedAssignment(assignment)}
            />
          ))}

          {activeTab === 'submitted' && submittedAssignments.map(assignment => {
            const submission = userSubmissions.find(s => s.assignmentId === assignment.id);
            return (
              <AssignmentCard
                key={assignment.id}
                assignment={assignment}
                submissions={submission ? [submission] : []}
                groups={groups}
                isAdmin={false}
                userSubmission={submission}
                onSubmit={() => handleViewSubmission(assignment)}
              />
            );
          })}

          {activeTab === 'graded' && submittedAssignments.filter(a => {
            const submission = userSubmissions.find(s => s.assignmentId === a.id);
            return submission?.status === 'graded';
          }).map(assignment => {
            const submission = userSubmissions.find(s => s.assignmentId === assignment.id);
            return (
              <AssignmentCard
                key={assignment.id}
                assignment={assignment}
                submissions={submission ? [submission] : []}
                groups={groups}
                isAdmin={false}
                userSubmission={submission}
                onSubmit={() => handleViewSubmission(assignment)}
              />
            );
          })}
        </div>

        {/* Empty States */}
        {activeTab === 'assignments' && pendingAssignments.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No pending assignments</h3>
            <p className="text-gray-600 dark:text-gray-400">Great job! You're all caught up.</p>
          </div>
        )}

        {activeTab === 'submitted' && submittedAssignments.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Clock className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No submitted assignments</h3>
            <p className="text-gray-600 dark:text-gray-400">Submit your assignments to see them here.</p>
          </div>
        )}

        {/* Submission Modal */}
        {selectedAssignment && (
          <SubmissionModal
            assignment={selectedAssignment}
            onClose={() => setSelectedAssignment(null)}
            onSubmit={(content, attachments) => {
              onSubmitAssignment(selectedAssignment.id, content, attachments);
              setSelectedAssignment(null);
            }}
          />
        )}

        {/* View Submission Modal */}
        {viewSubmissionAssignment && (
          <ViewSubmissionsModal
            assignment={viewSubmissionAssignment}
            submissions={userSubmissions.filter(s => s.assignmentId === viewSubmissionAssignment.id)}
            users={users}
            onClose={() => setViewSubmissionAssignment(null)}
            onGradeSubmission={() => {}} // Students can't grade
            isAdmin={false}
          />
        )}
      </div>
    </div>
  );
};
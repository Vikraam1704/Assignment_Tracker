import React, { useState } from 'react';
import { Plus, Users, FileText, Calendar, Award, ChevronRight, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import { User, Group, Assignment, Submission } from '../types';
import { CreateAssignmentModal } from './CreateAssignmentModal';
import { CreateGroupModal } from './CreateGroupModal';
import { AssignmentCard } from './AssignmentCard';
import { ViewSubmissionsModal } from './ViewSubmissionsModal';

interface AdminDashboardProps {
  users: User[];
  groups: Group[];
  assignments: Assignment[];
  submissions: Submission[];
  onCreateGroup: (name: string, description: string) => void;
  onCreateAssignment: (assignment: Omit<Assignment, 'id' | 'createdAt' | 'createdBy'>) => void;
  onGradeSubmission: (submissionId: string, grade: number, feedback: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  users,
  groups,
  assignments,
  submissions,
  onCreateGroup,
  onCreateAssignment,
  onGradeSubmission,
}) => {
  const [showCreateAssignment, setShowCreateAssignment] = useState(false);
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [viewSubmissionsAssignmentId, setViewSubmissionsAssignmentId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'assignments' | 'groups' | 'submissions'>('overview');

  const students = users.filter(u => u.role === 'student');
  const pendingSubmissions = submissions.filter(s => s.status === 'submitted');
  const totalSubmissions = submissions.length;
  const gradedSubmissions = submissions.filter(s => s.status === 'graded').length;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'assignments', label: 'Assignments', icon: FileText },
    { id: 'groups', label: 'Groups', icon: Users },
    { id: 'submissions', label: 'Submissions', icon: Calendar },
  ];

  const viewSubmissionsAssignment = viewSubmissionsAssignmentId 
    ? assignments.find(a => a.id === viewSubmissionsAssignmentId)
    : null;

  const viewSubmissionsData = viewSubmissionsAssignmentId
    ? submissions.filter(s => s.assignmentId === viewSubmissionsAssignmentId)
    : [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Users, label: 'Total Students', value: students.length, color: 'blue', trend: '+12%' },
                { icon: FileText, label: 'Active Assignments', value: assignments.length, color: 'green', trend: '+8%' },
                { icon: Clock, label: 'Pending Reviews', value: pendingSubmissions.length, color: 'orange', trend: '-5%' },
                { icon: CheckCircle2, label: 'Completion Rate', value: `${totalSubmissions > 0 ? Math.round((gradedSubmissions / totalSubmissions) * 100) : 0}%`, color: 'purple', trend: '+15%' },
              ].map((stat, index) => (
                <div key={index} className="group bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`flex-shrink-0 p-3 rounded-xl bg-gradient-to-br ${
                        stat.color === 'blue' ? 'from-blue-500 to-blue-600' :
                        stat.color === 'green' ? 'from-green-500 to-green-600' :
                        stat.color === 'orange' ? 'from-orange-500 to-orange-600' :
                        'from-purple-500 to-purple-600'
                      } shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                        <stat.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                      </div>
                    </div>
                    <div className={`text-xs font-medium px-2 py-1 rounded-full ${
                      stat.trend.startsWith('+') ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                      'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                    }`}>
                      {stat.trend}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Quick Actions</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => setShowCreateAssignment(true)}
                  className="group flex items-center justify-between p-6 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-300 dark:hover:border-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-300 transform hover:scale-105"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-200">
                      <Plus className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900 dark:text-white">Create Assignment</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Add a new assignment for students</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-200" />
                </button>

                <button
                  onClick={() => setShowCreateGroup(true)}
                  className="group flex items-center justify-between p-6 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-green-300 dark:hover:border-green-600 hover:bg-gradient-to-r hover:from-green-50 hover:to-teal-50 dark:hover:from-green-900/20 dark:hover:to-teal-900/20 transition-all duration-300 transform hover:scale-105"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-200">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900 dark:text-white">Create Group</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Organize students into groups</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 group-hover:translate-x-1 transition-all duration-200" />
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'assignments' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Assignments</h2>
              <button
                onClick={() => setShowCreateAssignment(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Plus className="w-4 h-4" />
                Create Assignment
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {assignments.map(assignment => {
                const assignmentSubmissions = submissions.filter(s => s.assignmentId === assignment.id);
                return (
                  <AssignmentCard
                    key={assignment.id}
                    assignment={assignment}
                    submissions={assignmentSubmissions}
                    groups={groups}
                    isAdmin={true}
                    onViewSubmissions={(assignmentId) => setViewSubmissionsAssignmentId(assignmentId)}
                  />
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'groups' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Groups</h2>
              <button
                onClick={() => setShowCreateGroup(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-teal-600 text-white px-6 py-3 rounded-xl hover:from-green-700 hover:to-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Plus className="w-4 h-4" />
                Create Group
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {groups.map(group => (
                <div key={group.id} className="group bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl hover:scale-105 transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{group.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{group.description}</p>
                    </div>
                    <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs px-3 py-1 rounded-full font-medium shadow-sm">
                      {group.studentIds.length} students
                    </span>
                  </div>

                  <div className="space-y-2">
                    {group.studentIds.map(studentId => {
                      const student = students.find(s => s.id === studentId);
                      return student ? (
                        <div key={studentId} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200">
                          <div className="w-8 h-8 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-600 dark:to-gray-500 rounded-full flex items-center justify-center shadow-sm">
                            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
                              {student.name.charAt(0)}
                            </span>
                          </div>
                          <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{student.name}</span>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'submissions' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Submissions</h2>
            
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-900">
                    <tr>
                      {['Student', 'Assignment', 'Submitted', 'Status', 'Grade'].map((header) => (
                        <th key={header} className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {submissions.map(submission => {
                      const student = students.find(s => s.id === submission.studentId);
                      const assignment = assignments.find(a => a.id === submission.assignmentId);
                      return (
                        <tr key={submission.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                <span className="text-xs font-medium text-white">
                                  {student?.name.charAt(0) || '?'}
                                </span>
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-900 dark:text-white">
                                  {student?.name || 'Unknown Student'}
                                </div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                  {student?.email || ''}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900 dark:text-white font-medium">
                              {assignment?.title || 'Unknown Assignment'}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                            {submission.submittedAt.toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                              submission.status === 'graded'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                : submission.status === 'submitted'
                                ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                                : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                            }`}>
                              {submission.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white font-medium">
                            {submission.grade ? `${submission.grade}/${assignment?.maxPoints}` : '-'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Modals */}
        {showCreateAssignment && (
          <CreateAssignmentModal
            groups={groups}
            onClose={() => setShowCreateAssignment(false)}
            onSubmit={onCreateAssignment}
          />
        )}

        {showCreateGroup && (
          <CreateGroupModal
            onClose={() => setShowCreateGroup(false)}
            onSubmit={onCreateGroup}
          />
        )}

        {viewSubmissionsAssignment && (
          <ViewSubmissionsModal
            assignment={viewSubmissionsAssignment}
            submissions={viewSubmissionsData}
            users={users}
            onClose={() => setViewSubmissionsAssignmentId(null)}
            onGradeSubmission={onGradeSubmission}
            isAdmin={true}
          />
        )}
      </div>
    </div>
  );
};
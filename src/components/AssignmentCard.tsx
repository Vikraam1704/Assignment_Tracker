import React from 'react';
import { Assignment, Submission, Group } from '../types';
import { Calendar, Users, FileText, Clock, Award, CheckCircle, AlertCircle, Eye } from 'lucide-react';

interface AssignmentCardProps {
  assignment: Assignment;
  submissions?: Submission[];
  groups?: Group[];
  isAdmin?: boolean;
  onSubmit?: () => void;
  onViewSubmissions?: (assignmentId: string) => void;
  userSubmission?: Submission;
}

export const AssignmentCard: React.FC<AssignmentCardProps> = ({
  assignment,
  submissions = [],
  groups = [],
  isAdmin = false,
  onSubmit,
  onViewSubmissions,
  userSubmission
}) => {
  const dueDate = new Date(assignment.dueDate);
  const isOverdue = dueDate < new Date();
  const submissionCount = submissions.length;
  const gradedCount = submissions.filter(s => s.status === 'graded').length;
  
  const assignedGroups = groups.filter(g => assignment.groupIds.includes(g.id));
  const totalStudents = assignedGroups.reduce((sum, group) => sum + group.studentIds.length, 0);

  const getStatusColor = () => {
    if (userSubmission) {
      if (userSubmission.status === 'graded') return 'from-green-500 to-green-600';
      if (userSubmission.status === 'submitted') return 'from-blue-500 to-blue-600';
    }
    if (isOverdue) return 'from-red-500 to-red-600';
    return 'from-gray-500 to-gray-600';
  };

  const getStatusText = () => {
    if (userSubmission) {
      if (userSubmission.status === 'graded') return 'Graded';
      if (userSubmission.status === 'submitted') return 'Submitted';
    }
    if (isOverdue) return 'Overdue';
    return 'Pending';
  };

  const getStatusIcon = () => {
    if (userSubmission) {
      if (userSubmission.status === 'graded') return CheckCircle;
      if (userSubmission.status === 'submitted') return Clock;
    }
    if (isOverdue) return AlertCircle;
    return Clock;
  };

  const StatusIcon = getStatusIcon();

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl hover:scale-105 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
            {assignment.title}
          </h3>
          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getStatusColor()} text-white shadow-sm`}>
              <StatusIcon className="w-3 h-3" />
              {getStatusText()}
            </div>
            <div className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
              <Award className="w-3 h-3" />
              {assignment.maxPoints} pts
            </div>
          </div>
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed line-clamp-2">
        {assignment.description}
      </p>

      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>Due: {dueDate.toLocaleDateString()}</span>
          </div>
          <div className="text-xs text-gray-400 dark:text-gray-500">
            {Math.ceil((dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days left
          </div>
        </div>
        
        {assignedGroups.length > 0 && (
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Users className="w-4 h-4" />
            <span>
              {assignedGroups.map(g => g.name).join(', ')} 
              {isAdmin && ` (${totalStudents} students)`}
            </span>
          </div>
        )}

        {isAdmin && (
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <FileText className="w-4 h-4" />
              <span>{submissionCount} submission{submissionCount !== 1 ? 's' : ''}</span>
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500">
              {gradedCount} graded
            </div>
          </div>
        )}

        {userSubmission && userSubmission.status === 'graded' && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800 rounded-xl p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-green-800 dark:text-green-300">Your Grade</span>
              <span className="text-lg font-bold text-green-600 dark:text-green-400">
                {userSubmission.grade}/{assignment.maxPoints}
              </span>
            </div>
            {userSubmission.feedback && (
              <p className="text-xs text-green-700 dark:text-green-300 italic">
                "{userSubmission.feedback}"
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex gap-3">
        {!isAdmin && !userSubmission && (
          <button
            onClick={onSubmit}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4" />
            Submit Assignment
          </button>
        )}
        
        {!isAdmin && userSubmission && (
          <button
            onClick={onSubmit}
            className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 text-white px-4 py-3 rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" />
            View Submission
          </button>
        )}
        
        {isAdmin && (
          <button
            onClick={() => onViewSubmissions?.(assignment.id)}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" />
            View Submissions ({submissionCount})
          </button>
        )}
      </div>
    </div>
  );
};
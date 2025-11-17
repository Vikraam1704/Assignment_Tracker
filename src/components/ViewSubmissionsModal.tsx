import React, { useState } from 'react';
import { X, User, Calendar, FileText, Award, MessageSquare, Download, Eye, Edit3 } from 'lucide-react';
import { Assignment, Submission, User as UserType } from '../types';

interface ViewSubmissionsModalProps {
  assignment: Assignment;
  submissions: Submission[];
  users: UserType[];
  onClose: () => void;
  onGradeSubmission: (submissionId: string, grade: number, feedback: string) => void;
  isAdmin: boolean;
}

export const ViewSubmissionsModal: React.FC<ViewSubmissionsModalProps> = ({
  assignment,
  submissions,
  users,
  onClose,
  onGradeSubmission,
  isAdmin,
}) => {
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [gradeForm, setGradeForm] = useState({ grade: '', feedback: '' });
  const [isGrading, setIsGrading] = useState(false);

  const handleGradeSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSubmission && gradeForm.grade && gradeForm.feedback) {
      setIsGrading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      onGradeSubmission(selectedSubmission.id, parseInt(gradeForm.grade), gradeForm.feedback);
      setGradeForm({ grade: '', feedback: '' });
      setSelectedSubmission(null);
      setIsGrading(false);
    }
  };

  const getSubmissionStatus = (submission: Submission) => {
    if (submission.status === 'graded') {
      return {
        color: 'from-green-500 to-green-600',
        text: 'Graded',
        icon: Award,
      };
    }
    if (submission.status === 'submitted') {
      return {
        color: 'from-blue-500 to-blue-600',
        text: 'Submitted',
        icon: FileText,
      };
    }
    return {
      color: 'from-red-500 to-red-600',
      text: 'Late',
      icon: Calendar,
    };
  };

  const averageGrade = submissions.filter(s => s.grade).length > 0
    ? Math.round(submissions.reduce((sum, s) => sum + (s.grade || 0), 0) / submissions.filter(s => s.grade).length)
    : 0;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden border border-gray-200 dark:border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
              {assignment.title} - Submissions
            </h2>
            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-1">
                <FileText className="w-4 h-4" />
                <span>{submissions.length} submission{submissions.length !== 1 ? 's' : ''}</span>
              </div>
              <div className="flex items-center gap-1">
                <Award className="w-4 h-4" />
                <span>{assignment.maxPoints} points max</span>
              </div>
              {isAdmin && averageGrade > 0 && (
                <div className="flex items-center gap-1">
                  <span>Avg: {averageGrade}%</span>
                </div>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex h-[calc(90vh-120px)]">
          {/* Submissions List */}
          <div className="w-1/2 border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
            <div className="p-6">
              <h3 className="font-medium text-gray-900 dark:text-white mb-4">All Submissions</h3>
              <div className="space-y-3">
                {submissions.map(submission => {
                  const student = users.find(u => u.id === submission.studentId);
                  const status = getSubmissionStatus(submission);
                  const StatusIcon = status.icon;
                  
                  return (
                    <div
                      key={submission.id}
                      onClick={() => setSelectedSubmission(submission)}
                      className={`p-4 border border-gray-200 dark:border-gray-700 rounded-xl cursor-pointer transition-all duration-200 hover:shadow-md ${
                        selectedSubmission?.id === submission.id
                          ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-white">
                              {student?.name.charAt(0) || '?'}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white text-sm">
                              {student?.name || 'Unknown Student'}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {submission.submittedAt.toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${status.color} text-white`}>
                          <StatusIcon className="w-3 h-3" />
                          {status.text}
                        </div>
                      </div>
                      
                      {submission.grade && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Grade:</span>
                          <span className="font-semibold text-green-600 dark:text-green-400">
                            {submission.grade}/{assignment.maxPoints}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
                
                {submissions.length === 0 && (
                  <div className="text-center py-12">
                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">No submissions yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Submission Details */}
          <div className="w-1/2 overflow-y-auto">
            {selectedSubmission ? (
              <div className="p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium text-gray-900 dark:text-white">Submission Details</h3>
                    {isAdmin && selectedSubmission.status !== 'graded' && (
                      <button
                        onClick={() => {
                          setGradeForm({
                            grade: selectedSubmission.grade?.toString() || '',
                            feedback: selectedSubmission.feedback || '',
                          });
                        }}
                        className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-teal-600 text-white px-4 py-2 rounded-lg hover:from-green-700 hover:to-teal-700 transition-all duration-200 text-sm font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                      >
                        <Edit3 className="w-4 h-4" />
                        Grade Submission
                      </button>
                    )}
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Student:</span>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {users.find(u => u.id === selectedSubmission.studentId)?.name}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Submitted:</span>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {selectedSubmission.submittedAt.toLocaleDateString()}
                        </p>
                      </div>
                      {selectedSubmission.grade && (
                        <>
                          <div>
                            <span className="text-gray-500 dark:text-gray-400">Grade:</span>
                            <p className="font-medium text-green-600 dark:text-green-400">
                              {selectedSubmission.grade}/{assignment.maxPoints}
                            </p>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-gray-400">Percentage:</span>
                            <p className="font-medium text-green-600 dark:text-green-400">
                              {Math.round((selectedSubmission.grade / assignment.maxPoints) * 100)}%
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {selectedSubmission.attachments && selectedSubmission.attachments.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">Attachments</h4>
                      <div className="space-y-2">
                        {selectedSubmission.attachments.map((file, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                            <div className="flex items-center gap-2">
                              <FileText className="w-4 h-4 text-gray-500" />
                              <span className="text-sm text-gray-700 dark:text-gray-300">{file}</span>
                            </div>
                            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm">
                              <Download className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-3">Submission Content</h4>
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 max-h-64 overflow-y-auto">
                    <pre className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono">
                      {selectedSubmission.content}
                    </pre>
                  </div>
                </div>

                {selectedSubmission.feedback && (
                  <div className="mb-6">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">Feedback</h4>
                    <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
                      <p className="text-green-800 dark:text-green-300 text-sm">
                        {selectedSubmission.feedback}
                      </p>
                    </div>
                  </div>
                )}

                {/* Grading Form */}
                {isAdmin && gradeForm.grade !== '' && (
                  <form onSubmit={handleGradeSubmission} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Grade (out of {assignment.maxPoints})
                      </label>
                      <input
                        type="number"
                        min="0"
                        max={assignment.maxPoints}
                        value={gradeForm.grade}
                        onChange={(e) => setGradeForm(prev => ({ ...prev, grade: e.target.value }))}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Feedback
                      </label>
                      <textarea
                        value={gradeForm.feedback}
                        onChange={(e) => setGradeForm(prev => ({ ...prev, feedback: e.target.value }))}
                        rows={4}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-200 text-gray-900 dark:text-white"
                        placeholder="Provide feedback for the student..."
                        required
                      />
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setGradeForm({ grade: '', feedback: '' })}
                        className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 font-medium"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isGrading}
                        className="flex-1 px-4 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-xl hover:from-green-700 hover:to-teal-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                      >
                        {isGrading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Grading...
                          </>
                        ) : (
                          'Submit Grade'
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <Eye className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">Select a submission to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
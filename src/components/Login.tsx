import React, { useState } from 'react';
import { LogIn, User, Lock, Sparkles, UserPlus, Mail } from 'lucide-react';

interface LoginProps {
  onLogin: (email: string, password: string) => boolean;
  onRegister: (name: string, email: string, password: string, role: 'admin' | 'student') => boolean;
  onClose?: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onRegister, onClose }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student' as 'admin' | 'student',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // Simulate loading for better UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (isRegistering) {
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        setIsLoading(false);
        return;
      }
      
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters long');
        setIsLoading(false);
        return;
      }

      const success = onRegister(formData.name, formData.email, formData.password, formData.role);
      if (success) {
        // Auto-login after successful registration
        onLogin(formData.email, formData.password);
      } else {
        setError('User with this email already exists');
      }
    } else {
      const success = onLogin(formData.email, formData.password);
      if (!success) {
        setError('Invalid credentials. Please try again.');
      }
    }
    setIsLoading(false);
  };

  const quickLogin = async (role: 'admin' | 'student') => {
    setIsLoading(true);
    const testEmail = role === 'admin' ? 'admin@school.edu' : 'john@student.edu';
    setFormData(prev => ({ ...prev, email: testEmail, password: 'password' }));
    
    await new Promise(resolve => setTimeout(resolve, 600));
    onLogin(testEmail, 'password');
    setIsLoading(false);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'student',
    });
    setError('');
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    resetForm();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xl flex items-center justify-center p-4 z-50 transition-all duration-700">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-indigo-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative bg-white/70 dark:bg-gray-950/70 backdrop-blur-2xl rounded-[2rem] shadow-2xl p-10 w-full max-w-lg border border-white/20 dark:border-white/10 transform hover:scale-[1.02] transition-all duration-500 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-indigo-500/5 rounded-[2rem]"></div>
        
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-all duration-300 p-3 hover:bg-white/60 dark:hover:bg-gray-800/60 rounded-2xl backdrop-blur-sm group"
          >
            <svg className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
        
        <div className="relative text-center mb-10">
          <div className="relative inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-3xl mb-8 shadow-2xl transform hover:rotate-6 hover:scale-110 transition-all duration-500 group">
            <Sparkles className="w-12 h-12 text-white group-hover:scale-110 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-3">
            Assignment Tracker
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 font-medium">
            {isRegistering ? 'Create your account' : 'Sign in to your account'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative space-y-8">
          <div className="space-y-6">
            {isRegistering && (
              <div className="group">
                <label className="block text-base font-semibold text-gray-800 dark:text-gray-200 mb-3">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-blue-500 transition-all duration-300 group-focus-within:scale-110" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full pl-12 pr-4 py-4 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-lg shadow-lg focus:shadow-xl hover:shadow-lg"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              </div>
            )}

            <div className="group">
              <label className="block text-base font-semibold text-gray-800 dark:text-gray-200 mb-3">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-blue-500 transition-all duration-300 group-focus-within:scale-110" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full pl-12 pr-4 py-4 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-lg shadow-lg focus:shadow-xl hover:shadow-lg"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="group">
              <label className="block text-base font-semibold text-gray-800 dark:text-gray-200 mb-3">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-blue-500 transition-all duration-300 group-focus-within:scale-110" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full pl-12 pr-4 py-4 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-lg shadow-lg focus:shadow-xl hover:shadow-lg"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            {isRegistering && (
              <>
                <div className="group">
                  <label className="block text-base font-semibold text-gray-800 dark:text-gray-200 mb-3">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-blue-500 transition-all duration-300 group-focus-within:scale-110" />
                    <input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                      className="w-full pl-12 pr-4 py-4 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-lg shadow-lg focus:shadow-xl hover:shadow-lg"
                      placeholder="Confirm your password"
                      required
                    />
                  </div>
                </div>

                <div className="group">
                  <label className="block text-base font-semibold text-gray-800 dark:text-gray-200 mb-3">
                    Account Type
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="flex items-center p-4 border border-gray-200 dark:border-gray-700 rounded-2xl hover:bg-white/60 dark:hover:bg-gray-700/60 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg backdrop-blur-sm">
                      <input
                        type="radio"
                        name="role"
                        value="student"
                        checked={formData.role === 'student'}
                        onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value as 'student' }))}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600"
                      />
                      <span className="ml-3 text-base font-medium text-gray-700 dark:text-gray-300">Student</span>
                    </label>
                    <label className="flex items-center p-4 border border-gray-200 dark:border-gray-700 rounded-2xl hover:bg-white/60 dark:hover:bg-gray-700/60 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg backdrop-blur-sm">
                      <input
                        type="radio"
                        name="role"
                        value="admin"
                        checked={formData.role === 'admin'}
                        onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value as 'admin' }))}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600"
                      />
                      <span className="ml-3 text-base font-medium text-gray-700 dark:text-gray-300">Admin</span>
                    </label>
                  </div>
                </div>
              </>
            )}
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-5 animate-shake backdrop-blur-sm">
              <p className="text-red-800 dark:text-red-400 text-base font-semibold">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="relative w-full bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white py-5 px-6 rounded-2xl hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-950 transition-all duration-300 flex items-center justify-center gap-3 font-bold text-lg shadow-2xl hover:shadow-blue-500/25 transform hover:scale-[1.02] hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
            {isLoading ? (
              <div className="relative w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : isRegistering ? (
              <UserPlus className="relative w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
            ) : (
              <LogIn className="relative w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
            )}
            <span className="relative">
              {isLoading ? (isRegistering ? 'Creating Account...' : 'Signing In...') : (isRegistering ? 'Create Account' : 'Sign In')}
            </span>
          </button>
        </form>

        <div className="relative mt-8 text-center">
          <button
            onClick={toggleMode}
            className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold text-base transition-all duration-300 hover:scale-105"
          >
            {isRegistering ? 'Already have an account? Sign in' : "Don't have an account? Register"}
          </button>
        </div>

        {!isRegistering && (
          <div className="relative mt-10 pt-8 border-t border-gray-200 dark:border-gray-700">
            <p className="text-base text-gray-600 dark:text-gray-400 text-center mb-6 font-medium">Quick login for demo:</p>
            <div className="flex gap-4">
              <button
                onClick={() => quickLogin('admin')}
                disabled={isLoading}
                className="group relative flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 px-6 rounded-2xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 text-base font-bold shadow-xl hover:shadow-purple-500/25 transform hover:scale-105 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                <span className="relative">
                Admin Login
                </span>
              </button>
              <button
                onClick={() => quickLogin('student')}
                disabled={isLoading}
                className="group relative flex-1 bg-gradient-to-r from-green-500 to-teal-500 text-white py-4 px-6 rounded-2xl hover:from-green-600 hover:to-teal-600 transition-all duration-300 text-base font-bold shadow-xl hover:shadow-green-500/25 transform hover:scale-105 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-teal-400 rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                <span className="relative">
                Student Login
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
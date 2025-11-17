import React from 'react';
import { useApp } from './hooks/useApp';
import { useTheme } from './hooks/useTheme';
import { LandingDashboard } from './components/LandingDashboard';
import { Login } from './components/Login';
import { Header } from './components/Header';
import { AdminDashboard } from './components/AdminDashboard';
import { StudentDashboard } from './components/StudentDashboard';

function App() {
  const [showLogin, setShowLogin] = React.useState(false);
  const { theme, toggleTheme } = useTheme();
  const {
    currentUser,
    users,
    groups,
    assignments,
    submissions,
    register,
    login,
    logout,
    createGroup,
    createAssignment,
    submitAssignment,
    gradeSubmission,
  } = useApp();

  // Show landing dashboard if no user is logged in and login modal is not shown
  if (!currentUser && !showLogin) {
    return (
      <LandingDashboard 
        onShowLogin={() => setShowLogin(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  // Show login modal
  if (!currentUser && showLogin) {
    return (
      <Login 
        onLogin={(email, password) => {
          const success = login(email, password);
          if (success) {
            setShowLogin(false);
          }
          return success;
        }} 
        onRegister={(name, email, password, role) => {
          const success = register(name, email, password, role);
          if (success) {
            login(email, password);
            setShowLogin(false);
          }
          return success;
        }}
        onClose={() => setShowLogin(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Header 
        user={currentUser} 
        onLogout={logout} 
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      
      {currentUser.role === 'admin' ? (
        <AdminDashboard
          users={users}
          groups={groups}
          assignments={assignments}
          submissions={submissions}
          onCreateGroup={createGroup}
          onCreateAssignment={createAssignment}
          onGradeSubmission={gradeSubmission}
        />
      ) : (
        <StudentDashboard
          user={currentUser}
          users={users}
          groups={groups}
          assignments={assignments}
          submissions={submissions}
          onSubmitAssignment={submitAssignment}
        />
      )}
    </div>
  );
}

export default App;
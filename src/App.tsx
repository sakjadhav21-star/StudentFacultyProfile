import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { DashboardLayout } from './components/DashboardLayout';
import { Dashboard } from './components/Dashboard';
import { StudentDashboard } from './components/StudentDashboard';
import { FacultyDashboard } from './components/FacultyDashboard';
import { FacultyAvailability } from './components/FacultyAvailability';
import { CoursesPage } from './components/CoursesPage';
import { DepartmentsPage } from './components/DepartmentsPage';
import { AcademicYearsPage } from './components/AcademicYearsPage';
import { AuthUser } from './types';
import { getUserByCredentials } from './data/mockData';

type AppState = 'login' | 'dashboard';
type DashboardView = 'dashboard' | 'faculty-availability' | 'courses' | 'departments' | 'academic-years' | 'users' | 'settings';

interface SlotBooking {
  booking_id: string;
  faculty_id: string;
  student_id: string;
  student_name: string;
  purpose: 'Doubt Solving' | 'Assignment Submission' | 'Project Submission';
  date: Date;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
}

export default function App() {
  const [appState, setAppState] = useState<AppState>('login');
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [activeTab, setActiveTab] = useState<DashboardView>('dashboard');
  const [facultySearchTerm, setFacultySearchTerm] = useState('');
  const [slotBookings, setSlotBookings] = useState<SlotBooking[]>([]);


  const handleLogin = (username: string, password: string) => {
    const user = getUserByCredentials(username, password);
    
    if (user) {
      const authUser: AuthUser = {
        user_id: user.user_id,
        username: user.username,
        role: user.role,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        related_id: user.related_id
      };
      
      setCurrentUser(authUser);
      setAppState('dashboard');
      setActiveTab('dashboard');
    } else {
      alert('Invalid credentials. Try:\n\nAdmin: admin/admin\nFaculty: sakshi.jadhav@vit.edu.in/2105\nStudent: sak.jadhav.21@vit.edu.in/Sakshi@2105\n\nOr use existing accounts:\nFaculty: john.doe/faculty123\nStudent: alice.johnson/student123');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAppState('login');
    setActiveTab('dashboard');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab as DashboardView);
  };

  const handleNavigateToFaculty = (searchTerm: string) => {
    setFacultySearchTerm(searchTerm);
    setActiveTab('faculty-availability');
  };



  // Render login page
  if (appState === 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Render role-specific dashboard content
  const renderDashboardContent = () => {
    // For non-admin users, handle their navigation
    if (currentUser.role === 'Student') {
      if (activeTab === 'faculty-availability') {
        return <FacultyAvailability 
          currentUser={currentUser} 
          initialSearchTerm={facultySearchTerm}
          onSearchTermUsed={() => setFacultySearchTerm('')}
          slotBookings={slotBookings}
          onBookSlot={setSlotBookings}
        />;
      }
      return <StudentDashboard currentUser={currentUser} />;
    }
    
    if (currentUser.role === 'Faculty') {
      if (activeTab === 'faculty-availability') {
        return <FacultyAvailability 
          currentUser={currentUser}
          initialSearchTerm={facultySearchTerm}
          onSearchTermUsed={() => setFacultySearchTerm('')}
          slotBookings={slotBookings}
          onBookSlot={setSlotBookings}
        />;
      }
      return <FacultyDashboard currentUser={currentUser} />;
    }

    // Admin dashboard with full navigation
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      
      case 'faculty-availability':
        return <FacultyAvailability 
          currentUser={currentUser}
          initialSearchTerm={facultySearchTerm}
          onSearchTermUsed={() => setFacultySearchTerm('')}
          slotBookings={slotBookings}
          onBookSlot={setSlotBookings}
        />;
      
      case 'courses':
        return <CoursesPage />;
      
      case 'departments':
        return <DepartmentsPage />;
      
      case 'academic-years':
        return <AcademicYearsPage />;
      
      case 'users':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-r from-slate-500 to-gray-500 rounded-xl shadow-lg">
                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Users</h2>
                <p className="text-slate-600">Manage system users and permissions</p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-slate-50 to-gray-50 border-2 border-dashed border-slate-200 rounded-lg p-8 text-center">
              <p className="text-slate-500 mb-2">User management interface coming soon...</p>
              <p className="text-sm text-slate-400">This will allow admins to manage user accounts, roles, and permissions.</p>
            </div>
          </div>
        );
      
      case 'settings':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-r from-violet-500 to-purple-500 rounded-xl shadow-lg">
                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
                <p className="text-slate-600">Configure system settings and preferences</p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-violet-50 to-purple-50 border-2 border-dashed border-violet-200 rounded-lg p-8 text-center">
              <p className="text-violet-600 mb-2">Settings panel coming soon...</p>
              <p className="text-sm text-violet-500">This will include system configuration, notification settings, and more.</p>
            </div>
          </div>
        );
      
      default:
        return <Dashboard />;
    }
  };

  return (
    <DashboardLayout
      currentUser={currentUser}
      activeTab={activeTab}
      onTabChange={handleTabChange}
      onLogout={handleLogout}
      onNavigateToFaculty={handleNavigateToFaculty}
    >
      {renderDashboardContent()}
    </DashboardLayout>
  );
}
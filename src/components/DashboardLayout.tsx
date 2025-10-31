import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { cn } from './ui/utils';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Building2,
  Calendar,
  UserCog,
  Settings,
  LogOut,
  Menu,
  X,
  Sparkles,
  UserCheck,
  Search,
  Mail,
} from 'lucide-react';
import { AuthUser } from '../types';
import { faculty, getDepartmentById } from '../data/mockData';

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentUser: AuthUser;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
  onNavigateToFaculty?: (searchTerm: string) => void;
}

const adminNavigation = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard, color: 'from-violet-500 to-purple-500' },
  { id: 'faculty-availability', name: 'Faculty Availability', icon: UserCheck, color: 'from-emerald-500 to-teal-500' },
  { id: 'courses', name: 'Courses', icon: BookOpen, color: 'from-orange-500 to-red-500' },
  { id: 'departments', name: 'Departments', icon: Building2, color: 'from-purple-500 to-pink-500' },
  { id: 'academic-years', name: 'Academic Years', icon: Calendar, color: 'from-indigo-500 to-purple-500' },
  { id: 'users', name: 'Users', icon: UserCog, color: 'from-slate-500 to-gray-500' },
];

const getRoleConfig = (role: string) => {
  switch (role) {
    case 'Admin':
      return {
        navigation: adminNavigation,
        title: 'SFPMS',
        subtitle: 'Admin Dashboard',
        color: 'from-violet-500 to-purple-500'
      };
    case 'Faculty':
      return {
        navigation: [
          { id: 'dashboard', name: 'My Dashboard', icon: LayoutDashboard, color: 'from-emerald-500 to-teal-500' },
          { id: 'faculty-availability', name: 'My Availability', icon: UserCheck, color: 'from-blue-500 to-cyan-500' }
        ],
        title: 'SFPMS',
        subtitle: 'Faculty Portal',
        color: 'from-emerald-500 to-teal-500'
      };
    case 'Student':
      return {
        navigation: [
          { id: 'dashboard', name: 'My Dashboard', icon: LayoutDashboard, color: 'from-blue-500 to-cyan-500' },
          { id: 'faculty-availability', name: 'Find Faculty', icon: UserCheck, color: 'from-emerald-500 to-teal-500' }
        ],
        title: 'SFPMS',
        subtitle: 'Student Portal',
        color: 'from-blue-500 to-cyan-500'
      };
    default:
      return {
        navigation: adminNavigation,
        title: 'SFPMS',
        subtitle: 'Dashboard',
        color: 'from-violet-500 to-purple-500'
      };
  }
};

export function DashboardLayout({ children, currentUser, activeTab, onTabChange, onLogout, onNavigateToFaculty }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const roleConfig = getRoleConfig(currentUser.role);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter faculty based on search query
  const searchResults = searchQuery.trim() 
    ? faculty.filter(f => {
        const fullName = `${f.first_name} ${f.last_name}`.toLowerCase();
        const query = searchQuery.toLowerCase();
        return fullName.includes(query) || 
               f.email.toLowerCase().includes(query) ||
               f.faculty_id.toLowerCase().includes(query);
      }).slice(0, 5) // Limit to 5 results
    : [];

  const handleSearchFocus = () => {
    if (searchQuery.trim()) {
      setShowSearchResults(true);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setShowSearchResults(value.trim().length > 0);
  };

  const handleFacultyClick = (facultyName: string) => {
    setShowSearchResults(false);
    onNavigateToFaculty?.(facultyName);
    setSearchQuery('');
  };

  const handleViewAllResults = () => {
    setShowSearchResults(false);
    onNavigateToFaculty?.(searchQuery);
    setSearchQuery('');
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Admin':
        return 'bg-gradient-to-r from-violet-500 to-purple-500 text-white';
      case 'Faculty':
        return 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white';
      case 'Student':
        return 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white';
      default:
        return 'bg-slate-500 text-white';
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 w-72 bg-white/95 backdrop-blur-lg border-r border-slate-200/60 z-50 transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 shadow-xl lg:shadow-none",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200/60">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className={`absolute inset-0 bg-gradient-to-r ${roleConfig.color} rounded-xl blur-md opacity-75`}></div>
                <div className={`relative bg-gradient-to-r ${roleConfig.color} p-3 rounded-xl shadow-lg`}>
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <h2 className={`text-lg font-bold bg-gradient-to-r ${roleConfig.color} bg-clip-text text-transparent`}>
                  {roleConfig.title}
                </h2>
                <p className="text-xs text-slate-500 font-medium">{roleConfig.subtitle}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden hover:bg-slate-100 rounded-lg"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* User Info */}
          <div className="px-6 py-4 border-b border-slate-200/60">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${roleConfig.color} flex items-center justify-center shadow-lg`}>
                <span className="text-white font-bold text-sm">
                  {currentUser.first_name[0]}{currentUser.last_name[0]}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {currentUser.first_name} {currentUser.last_name}
                </p>
                <div className="flex items-center gap-2">
                  <Badge className={`text-xs px-2 py-1 border-0 ${getRoleBadgeColor(currentUser.role)}`}>
                    {currentUser.role}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
            <div className="mb-4">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Main Menu</p>
            </div>
            {roleConfig.navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  className={cn(
                    "w-full justify-start h-12 rounded-xl font-medium transition-all duration-200 group relative overflow-hidden",
                    isActive 
                      ? "bg-gradient-to-r text-white shadow-lg transform scale-[1.02] " + item.color
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:scale-[1.01] hover:shadow-sm"
                  )}
                  onClick={() => {
                    onTabChange(item.id);
                    setSidebarOpen(false);
                  }}
                >
                  <div className={cn(
                    "flex items-center w-full transition-all duration-200",
                    isActive && "text-white"
                  )}>
                    <div className={cn(
                      "p-2 rounded-lg mr-3 transition-all duration-200",
                      isActive 
                        ? "bg-white/20 backdrop-blur-sm" 
                        : "bg-transparent group-hover:bg-slate-100"
                    )}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm">{item.name}</span>
                  </div>
                  {isActive && (
                    <div className="absolute right-2">
                      <Sparkles className="h-4 w-4 text-white/70" />
                    </div>
                  )}
                </Button>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-slate-200/60 space-y-2">
            {currentUser.role === 'Admin' && (
              <Button
                variant="ghost"
                className="w-full justify-start h-12 rounded-xl font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200 hover:scale-[1.01]"
                onClick={() => onTabChange('settings')}
              >
                <div className="p-2 rounded-lg mr-3 bg-transparent hover:bg-slate-100 transition-all duration-200">
                  <Settings className="h-5 w-5" />
                </div>
                <span className="text-sm">Settings</span>
              </Button>
            )}
            <Button
              variant="ghost"
              className="w-full justify-start h-12 rounded-xl font-medium text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-200 hover:scale-[1.01]"
              onClick={onLogout}
            >
              <div className="p-2 rounded-lg mr-3 bg-transparent hover:bg-red-100 transition-all duration-200">
                <LogOut className="h-5 w-5" />
              </div>
              <span className="text-sm">Logout</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top header */}
        <header className="bg-white/80 backdrop-blur-lg border-b border-slate-200/60 px-6 py-4 flex items-center shadow-sm">
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden mr-4 hover:bg-slate-100 rounded-lg"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-3 flex-1">
            <h1 className="text-xl font-bold text-slate-900">
              {roleConfig.navigation.find(item => item.id === activeTab)?.name || 'Dashboard'}
            </h1>
            <div className="h-6 w-px bg-slate-200"></div>
            <p className="text-sm text-slate-500 hidden md:block">
              {currentUser.role === 'Admin' 
                ? 'Manage your institution efficiently'
                : currentUser.role === 'Faculty'
                ? 'Manage your courses and students'
                : 'View your academic information'
              }
            </p>
          </div>
          
          {/* Student Quick Search */}
          {currentUser.role === 'Student' && (
            <div className="relative mr-4" ref={searchRef}>
              <div className="relative w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search for teachers..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onFocus={handleSearchFocus}
                  className="pl-10 pr-4 h-10 bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 transition-all duration-200 shadow-sm"
                />
              </div>

              {/* Search Results Dropdown */}
              {showSearchResults && searchResults.length > 0 && (
                <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden z-50 animate-slide-in">
                  <div className="p-2 space-y-1 max-h-96 overflow-y-auto">
                    {searchResults.map((facultyMember) => {
                      const department = getDepartmentById(facultyMember.department_id);
                      return (
                        <button
                          key={facultyMember.faculty_id}
                          onClick={() => handleFacultyClick(`${facultyMember.first_name} ${facultyMember.last_name}`)}
                          className="w-full flex items-start gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors duration-200 text-left group"
                        >
                          <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                            <span className="text-white font-bold text-sm">
                              {facultyMember.first_name[0]}{facultyMember.last_name[0]}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-semibold text-slate-900 truncate">
                                {facultyMember.first_name} {facultyMember.last_name}
                              </p>
                              <Search className="h-4 w-4 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <p className="text-xs text-slate-600 truncate">{department?.department_name}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <Mail className="h-3 w-3 text-slate-400" />
                              <p className="text-xs text-slate-500 truncate">{facultyMember.email}</p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="border-t border-slate-200 p-2">
                    <button
                      onClick={handleViewAllResults}
                      className="w-full text-center text-sm text-blue-600 hover:text-blue-700 font-medium py-2 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                    >
                      View all results in Faculty Availability →
                    </button>
                  </div>
                </div>
              )}

              {/* No Results */}
              {showSearchResults && searchQuery.trim() && searchResults.length === 0 && (
                <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden z-50 animate-slide-in">
                  <div className="p-4 text-center">
                    <p className="text-sm text-slate-500">No teachers found</p>
                    <p className="text-xs text-slate-400 mt-1">Try searching by name or email</p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="ml-auto">
            <Badge className={`${getRoleBadgeColor(currentUser.role)} border-0 shadow-sm`}>
              {currentUser.role}
            </Badge>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6 animate-slide-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
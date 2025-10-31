import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { 
  Search, 
  Users, 
  Filter, 
  Clock, 
  MapPin, 
  Phone, 
  Mail,
  UserCheck,
  Calendar,
  BookOpen,
  Settings,
  CheckCircle,
  XCircle,
  AlertCircle,
  Building2,
  HelpCircle,
  FileText,
  FolderKanban,
  CalendarCheck,
  Edit2
} from 'lucide-react';
import { AuthUser } from '../types';
import { faculty, getDepartmentById, students } from '../data/mockData';
import { toast } from 'sonner@2.0.3';

interface FacultyAvailabilityStatus {
  faculty_id: string;
  status: 'Available' | 'Busy' | 'Not Available';
  last_updated: Date;
  next_available?: string;
  office_location?: string;
  specializations: string[];
  office_hours: {
    day: string;
    start_time: string;
    end_time: string;
  }[];
}

interface SlotBooking {
  booking_id: string;
  faculty_id: string;
  student_id: string;
  student_name: string;
  purpose: 'Doubt Solving' | 'Assignment Submission' | 'Project Submission';
  date: Date;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
}

interface FacultyAvailabilityProps {
  currentUser: AuthUser;
  initialSearchTerm?: string;
  onSearchTermUsed?: () => void;
  slotBookings: SlotBooking[];
  onBookSlot: (bookings: SlotBooking[]) => void;
}

// Mock availability data - Initialize for all faculty members
const mockAvailabilityData: FacultyAvailabilityStatus[] = [
  {
    faculty_id: 'F001',
    status: 'Available',
    last_updated: new Date(),
    office_location: 'Room 301, CS Block',
    specializations: ['Database Systems', 'Data Mining', 'Web Development'],
    office_hours: [
      { day: 'Monday', start_time: '10:00 AM', end_time: '12:00 PM' },
      { day: 'Wednesday', start_time: '2:00 PM', end_time: '4:00 PM' },
      { day: 'Friday', start_time: '11:00 AM', end_time: '1:00 PM' }
    ]
  },
  {
    faculty_id: 'F002',
    status: 'Busy',
    last_updated: new Date(Date.now() - 30 * 60 * 1000),
    next_available: 'Available at 3:00 PM',
    office_location: 'Room 205, Math Building',
    specializations: ['Machine Learning', 'AI', 'Data Science'],
    office_hours: [
      { day: 'Tuesday', start_time: '9:00 AM', end_time: '11:00 AM' },
      { day: 'Thursday', start_time: '1:00 PM', end_time: '3:00 PM' }
    ]
  },
  {
    faculty_id: 'F003',
    status: 'Not Available',
    last_updated: new Date(Date.now() - 15 * 60 * 1000),
    next_available: 'Available tomorrow at 10:00 AM',
    office_location: 'Room 410, Business Block',
    specializations: ['Software Engineering', 'System Design', 'Mobile Development'],
    office_hours: [
      { day: 'Monday', start_time: '1:00 PM', end_time: '3:00 PM' },
      { day: 'Friday', start_time: '10:00 AM', end_time: '12:00 PM' }
    ]
  },
  {
    faculty_id: 'F004',
    status: 'Available',
    last_updated: new Date(),
    office_location: 'Room 108, IT Block',
    specializations: ['Cloud Computing', 'DevOps', 'Cybersecurity'],
    office_hours: [
      { day: 'Tuesday', start_time: '10:00 AM', end_time: '12:00 PM' },
      { day: 'Thursday', start_time: '2:00 PM', end_time: '4:00 PM' }
    ]
  },
  {
    faculty_id: 'F005',
    status: 'Available',
    last_updated: new Date(),
    office_location: 'Room 215, CS Block',
    specializations: ['Algorithms', 'Data Structures', 'Programming'],
    office_hours: [
      { day: 'Monday', start_time: '9:00 AM', end_time: '11:00 AM' },
      { day: 'Wednesday', start_time: '3:00 PM', end_time: '5:00 PM' }
    ]
  },
  {
    faculty_id: 'F006',
    status: 'Available',
    last_updated: new Date(),
    office_location: 'Room 310, Math Building',
    specializations: ['Statistics', 'Probability', 'Linear Algebra'],
    office_hours: [
      { day: 'Tuesday', start_time: '11:00 AM', end_time: '1:00 PM' },
      { day: 'Thursday', start_time: '10:00 AM', end_time: '12:00 PM' }
    ]
  },
  {
    faculty_id: 'F007',
    status: 'Busy',
    last_updated: new Date(Date.now() - 45 * 60 * 1000),
    next_available: 'Available at 4:00 PM',
    office_location: 'Room 502, Business Block',
    specializations: ['Marketing', 'Finance', 'Management'],
    office_hours: [
      { day: 'Monday', start_time: '2:00 PM', end_time: '4:00 PM' },
      { day: 'Friday', start_time: '9:00 AM', end_time: '11:00 AM' }
    ]
  },
  {
    faculty_id: 'F008',
    status: 'Available',
    last_updated: new Date(),
    office_location: 'Room 203, IT Block',
    specializations: ['Web Development', 'Mobile Apps', 'UI/UX'],
    office_hours: [
      { day: 'Wednesday', start_time: '10:00 AM', end_time: '12:00 PM' },
      { day: 'Friday', start_time: '2:00 PM', end_time: '4:00 PM' }
    ]
  },
  {
    faculty_id: 'F009',
    status: 'Available',
    last_updated: new Date(),
    office_location: 'Room 405, CS Block',
    specializations: ['Operating Systems', 'Computer Networks', 'Security'],
    office_hours: [
      { day: 'Tuesday', start_time: '9:00 AM', end_time: '11:00 AM' },
      { day: 'Thursday', start_time: '3:00 PM', end_time: '5:00 PM' }
    ]
  },
  {
    faculty_id: 'F010',
    status: 'Not Available',
    last_updated: new Date(Date.now() - 20 * 60 * 1000),
    next_available: 'Available at 2:00 PM',
    office_location: 'Room 112, Math Building',
    specializations: ['Calculus', 'Differential Equations', 'Analysis'],
    office_hours: [
      { day: 'Monday', start_time: '11:00 AM', end_time: '1:00 PM' },
      { day: 'Wednesday', start_time: '1:00 PM', end_time: '3:00 PM' }
    ]
  },
  {
    faculty_id: 'F011',
    status: 'Busy',
    last_updated: new Date(Date.now() - 10 * 60 * 1000),
    next_available: 'Available at 5:00 PM',
    office_location: 'Room 305, Business Block',
    specializations: ['Economics', 'Business Strategy', 'Analytics'],
    office_hours: [
      { day: 'Tuesday', start_time: '2:00 PM', end_time: '4:00 PM' },
      { day: 'Friday', start_time: '10:00 AM', end_time: '12:00 PM' }
    ]
  },
  {
    faculty_id: 'F012',
    status: 'Available',
    last_updated: new Date(),
    office_location: 'Room 401, IT Block',
    specializations: ['Database Systems', 'Big Data', 'Cloud Computing'],
    office_hours: [
      { day: 'Monday', start_time: '10:00 AM', end_time: '12:00 PM' },
      { day: 'Thursday', start_time: '1:00 PM', end_time: '3:00 PM' }
    ]
  },
  {
    faculty_id: 'F013',
    status: 'Available',
    last_updated: new Date(),
    office_location: 'Room 118, CS Block',
    specializations: ['Machine Learning', 'Deep Learning', 'AI'],
    office_hours: [
      { day: 'Wednesday', start_time: '9:00 AM', end_time: '11:00 AM' },
      { day: 'Friday', start_time: '1:00 PM', end_time: '3:00 PM' }
    ]
  },
  {
    faculty_id: 'F014',
    status: 'Available',
    last_updated: new Date(),
    office_location: 'Room 507, IT Block',
    specializations: ['Software Engineering', 'DevOps', 'Testing'],
    office_hours: [
      { day: 'Tuesday', start_time: '10:00 AM', end_time: '12:00 PM' },
      { day: 'Thursday', start_time: '2:00 PM', end_time: '4:00 PM' }
    ]
  }
];

export function FacultyAvailability({ currentUser, initialSearchTerm = '', onSearchTermUsed, slotBookings, onBookSlot }: FacultyAvailabilityProps) {
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [availabilityData, setAvailabilityData] = useState<FacultyAvailabilityStatus[]>(mockAvailabilityData);
  const [showBookingDialog, setShowBookingDialog] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<{ facultyId: string; purpose: SlotBooking['purpose'] } | null>(null);
  const [showOfficeHoursDialog, setShowOfficeHoursDialog] = useState(false);
  const [editingOfficeHours, setEditingOfficeHours] = useState<FacultyAvailabilityStatus['office_hours']>([]);
  const [showClassroomDialog, setShowClassroomDialog] = useState(false);
  const [classroomInput, setClassroomInput] = useState('');

  // Use initial search term when provided
  useEffect(() => {
    if (initialSearchTerm) {
      setSearchTerm(initialSearchTerm);
      onSearchTermUsed?.();
    }
  }, [initialSearchTerm, onSearchTermUsed]);

  const handleBookSlot = (facultyId: string, purpose: SlotBooking['purpose']) => {
    if (currentUser.role !== 'Student') return;
    
    // Get student info
    const student = students.find(s => s.student_id === currentUser.related_id);
    const studentName = student ? `${student.first_name} ${student.last_name}` : 'Unknown Student';
    
    const newBooking: SlotBooking = {
      booking_id: `B${Date.now()}`,
      faculty_id: facultyId,
      student_id: currentUser.related_id || '',
      student_name: studentName,
      purpose: purpose,
      date: new Date(),
      status: 'Pending'
    };
    
    onBookSlot([...slotBookings, newBooking]);
    setSelectedBooking({ facultyId, purpose });
    setShowBookingDialog(true);
    
    // Auto-hide dialog after 3 seconds
    setTimeout(() => {
      setShowBookingDialog(false);
      setSelectedBooking(null);
    }, 3000);
  };

  const handleUpdateBookingStatus = (bookingId: string, newStatus: SlotBooking['status']) => {
    const updatedBookings = slotBookings.map(booking =>
      booking.booking_id === bookingId ? { ...booking, status: newStatus } : booking
    );
    onBookSlot(updatedBookings);
  };

  const handleOpenOfficeHoursDialog = () => {
    if (currentFacultyAvailability) {
      setEditingOfficeHours([...currentFacultyAvailability.office_hours]);
      setShowOfficeHoursDialog(true);
    }
  };

  const handleAddOfficeHour = () => {
    setEditingOfficeHours([
      ...editingOfficeHours,
      { day: 'Monday', start_time: '09:00 AM', end_time: '10:00 AM' }
    ]);
  };

  const handleRemoveOfficeHour = (index: number) => {
    setEditingOfficeHours(editingOfficeHours.filter((_, i) => i !== index));
  };

  const handleUpdateOfficeHour = (index: number, field: 'day' | 'start_time' | 'end_time', value: string) => {
    const updated = [...editingOfficeHours];
    updated[index] = { ...updated[index], [field]: value };
    setEditingOfficeHours(updated);
  };

  const handleSaveOfficeHours = () => {
    if (!currentFacultyData) return;
    
    const updated = availabilityData.map(item =>
      item.faculty_id === currentFacultyData.faculty_id
        ? { ...item, office_hours: editingOfficeHours }
        : item
    );
    setAvailabilityData(updated);
    setShowOfficeHoursDialog(false);
  };

  // Get bookings for current faculty member
  const currentFacultyData = currentUser.role === 'Faculty' 
    ? faculty.find(f => f.faculty_id === currentUser.related_id)
    : null;

  const myBookings = currentFacultyData
    ? slotBookings.filter(booking => booking.faculty_id === currentFacultyData.faculty_id)
    : [];

  const pendingBookings = myBookings.filter(b => b.status === 'Pending');
  const confirmedBookings = myBookings.filter(b => b.status === 'Confirmed');

  // Filter faculty based on search and filters
  const filteredFaculty = faculty.filter(f => {
    const facultyAvailability = availabilityData.find(a => a.faculty_id === f.faculty_id);
    
    const matchesSearch = searchTerm === '' || 
      `${f.first_name} ${f.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (facultyAvailability?.office_location?.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || facultyAvailability?.status === statusFilter;
    const matchesDepartment = departmentFilter === 'all' || f.department_id === departmentFilter;
    
    return matchesSearch && matchesStatus && matchesDepartment;
  });

  const currentFacultyAvailability = currentFacultyData 
    ? availabilityData.find(a => a.faculty_id === currentFacultyData.faculty_id)
    : null;

  const getPurposeBadgeColor = (purpose: SlotBooking['purpose']) => {
    switch (purpose) {
      case 'Doubt Solving':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Assignment Submission':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Project Submission':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPurposeIcon = (purpose: SlotBooking['purpose']) => {
    switch (purpose) {
      case 'Doubt Solving':
        return <HelpCircle className="h-4 w-4 text-blue-600" />;
      case 'Assignment Submission':
        return <FileText className="h-4 w-4 text-purple-600" />;
      case 'Project Submission':
        return <FolderKanban className="h-4 w-4 text-emerald-600" />;
    }
  };

  const formatBookingTime = (date: Date) => {
    return new Date(date).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleStatusUpdate = (newStatus: FacultyAvailabilityStatus['status']) => {
    if (!currentFacultyData) return;

    setAvailabilityData(prev => prev.map(item => 
      item.faculty_id === currentFacultyData.faculty_id 
        ? { ...item, status: newStatus, last_updated: new Date() }
        : item
    ));
    toast.success(`Status updated to ${newStatus}`);
  };

  const handleOpenClassroomDialog = () => {
    if (currentFacultyAvailability?.office_location) {
      setClassroomInput(currentFacultyAvailability.office_location);
    }
    setShowClassroomDialog(true);
  };

  const handleUpdateClassroom = () => {
    if (!currentFacultyData || !classroomInput.trim()) return;

    setAvailabilityData(prev => prev.map(item => 
      item.faculty_id === currentFacultyData.faculty_id 
        ? { ...item, office_location: classroomInput.trim() }
        : item
    ));
    setShowClassroomDialog(false);
    toast.success('Classroom location updated successfully!');
  };

  const getStatusBadge = (status: FacultyAvailabilityStatus['status']) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Busy':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Not Available':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: FacultyAvailabilityStatus['status']) => {
    switch (status) {
      case 'Available':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'Busy':
        return <AlertCircle className="h-4 w-4 text-orange-600" />;
      case 'Not Available':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <XCircle className="h-4 w-4 text-gray-600" />;
    }
  };

  const formatLastUpdated = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  // Faculty Booked Slots Card (shown only to faculty users)
  const FacultyBookedSlotsCard = () => {
    if (currentUser.role !== 'Faculty' || !currentFacultyData) {
      return null;
    }

    return (
      <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm mb-6">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-blue-200 p-6">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-3 text-xl font-bold text-slate-900">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
                <CalendarCheck className="h-5 w-5 text-white" />
              </div>
              Student Slot Bookings
            </CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-orange-50 border-orange-200 text-orange-700 px-3 py-1">
                {pendingBookings.length} Pending
              </Badge>
              <Badge variant="outline" className="bg-green-50 border-green-200 text-green-700 px-3 py-1">
                {confirmedBookings.length} Confirmed
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          {myBookings.length === 0 ? (
            <div className="text-center py-8">
              <CalendarCheck className="h-12 w-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 font-medium">No slot bookings yet</p>
              <p className="text-sm text-slate-400 mt-1">Students will be able to book slots when you're available</p>
            </div>
          ) : (
            <div className="space-y-3">
              {myBookings.map((booking) => (
                <div
                  key={booking.booking_id}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    booking.status === 'Pending'
                      ? 'bg-orange-50/50 border-orange-200 hover:bg-orange-50'
                      : booking.status === 'Confirmed'
                      ? 'bg-green-50/50 border-green-200 hover:bg-green-50'
                      : 'bg-slate-50/50 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-sm">
                          <span className="text-white font-bold text-sm">
                            {booking.student_name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{booking.student_name}</p>
                          <p className="text-xs text-slate-500">{formatBookingTime(booking.date)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-13">
                        {getPurposeIcon(booking.purpose)}
                        <Badge className={`${getPurposeBadgeColor(booking.purpose)} text-xs font-medium`}>
                          {booking.purpose}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      {booking.status === 'Pending' && (
                        <>
                          <Button
                            size="sm"
                            onClick={() => handleUpdateBookingStatus(booking.booking_id, 'Confirmed')}
                            className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white h-8 px-4"
                          >
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Accept
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleUpdateBookingStatus(booking.booking_id, 'Cancelled')}
                            className="border-red-200 text-red-700 hover:bg-red-50 h-8 px-4"
                          >
                            <XCircle className="h-3 w-3 mr-1" />
                            Decline
                          </Button>
                        </>
                      )}
                      {booking.status === 'Confirmed' && (
                        <Button
                          size="sm"
                          onClick={() => handleUpdateBookingStatus(booking.booking_id, 'Completed')}
                          className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white h-8 px-4"
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Mark Complete
                        </Button>
                      )}
                      {(booking.status === 'Cancelled' || booking.status === 'Completed') && (
                        <Badge variant="outline" className="text-xs">
                          {booking.status}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  // Faculty Status Update Card (shown only to faculty users)
  const FacultyStatusCard = () => {
    if (currentUser.role !== 'Faculty' || !currentFacultyData || !currentFacultyAvailability) {
      return null;
    }

    return (
      <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm mb-6">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 p-6">
          <CardTitle className="flex items-center gap-3 text-xl font-bold text-slate-900">
            <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg">
              <Settings className="h-5 w-5 text-white" />
            </div>
            My Availability Status
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-6">
            {/* Current Status Display */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">Current Status</label>
              <div className="flex items-center gap-3 mb-4">
                {getStatusIcon(currentFacultyAvailability.status)}
                <Badge className={`${getStatusBadge(currentFacultyAvailability.status)} px-4 py-2 font-semibold text-base`}>
                  {currentFacultyAvailability.status}
                </Badge>
                <span className="text-sm text-slate-500">
                  Updated {formatLastUpdated(currentFacultyAvailability.last_updated)}
                </span>
              </div>
            </div>

            {/* Status and Classroom Update Side by Side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Availability Status */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-700">Update Your Status</label>
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    size="lg"
                    variant={currentFacultyAvailability.status === 'Available' ? 'default' : 'outline'}
                    onClick={() => handleStatusUpdate('Available')}
                    className={`flex flex-col items-center gap-2 h-24 ${
                      currentFacultyAvailability.status === 'Available'
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg hover:shadow-xl'
                        : 'hover:bg-green-50 hover:border-green-300 border-2'
                    }`}
                  >
                    <CheckCircle className="h-6 w-6" />
                    <span className="font-semibold text-xs">Available</span>
                  </Button>
                  <Button
                    size="lg"
                    variant={currentFacultyAvailability.status === 'Busy' ? 'default' : 'outline'}
                    onClick={() => handleStatusUpdate('Busy')}
                    className={`flex flex-col items-center gap-2 h-24 ${
                      currentFacultyAvailability.status === 'Busy'
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg hover:shadow-xl'
                        : 'hover:bg-orange-50 hover:border-orange-300 border-2'
                    }`}
                  >
                    <AlertCircle className="h-6 w-6" />
                    <span className="font-semibold text-xs">Busy</span>
                  </Button>
                  <Button
                    size="lg"
                    variant={currentFacultyAvailability.status === 'Not Available' ? 'default' : 'outline'}
                    onClick={() => handleStatusUpdate('Not Available')}
                    className={`flex flex-col items-center gap-2 h-24 ${
                      currentFacultyAvailability.status === 'Not Available'
                        ? 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-lg hover:shadow-xl'
                        : 'hover:bg-red-50 hover:border-red-300 border-2'
                    }`}
                  >
                    <XCircle className="h-6 w-6" />
                    <span className="font-semibold text-xs">Not Available</span>
                  </Button>
                </div>
              </div>

              {/* Classroom Location */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-700">Current Classroom Location</label>
                <div className="flex items-start gap-3 p-4 bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50 rounded-lg border-2 border-violet-200 min-h-[96px]">
                  <div className="p-2 bg-white rounded-lg shadow-sm flex-shrink-0">
                    <MapPin className="h-5 w-5 text-violet-600" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-2">
                    <p className="font-bold text-slate-900">
                      {currentFacultyAvailability.office_location || 'Not set'}
                    </p>
                    <p className="text-xs text-violet-700 bg-white/70 px-2 py-1 rounded inline-block">
                      👁️ Visible to all students
                    </p>
                    <Button
                      size="sm"
                      onClick={handleOpenClassroomDialog}
                      className="w-full mt-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:from-violet-700 hover:to-purple-700 shadow-md hover:shadow-lg transition-all font-semibold"
                    >
                      <Edit2 className="h-4 w-4 mr-2" />
                      Update Classroom Location
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick Actions */}
            <div className="pt-4 border-t border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-3">Quick Actions</label>
              <div className="grid grid-cols-1 gap-3">
                <Button 
                  variant="outline" 
                  onClick={handleOpenOfficeHoursDialog}
                  className="w-full justify-start h-12 hover:bg-emerald-50 hover:border-emerald-300 border-2"
                >
                  <Calendar className="h-5 w-5 mr-2" />
                  Manage Office Hours
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl shadow-lg">
              <UserCheck className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Faculty Availability</h2>
              <p className="text-slate-600">
                {currentUser.role === 'Student' 
                  ? 'Find available faculty for help and guidance'
                  : currentUser.role === 'Faculty'
                  ? 'Manage your availability and connect with students'
                  : 'Monitor faculty availability across departments'
                }
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Faculty Booked Slots Card */}
      <FacultyBookedSlotsCard />

      {/* Faculty Status Update Card */}
      <FacultyStatusCard />

      {/* Search and filters */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search by name, email, or classroom..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-12 bg-white border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 transition-all duration-200"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <XCircle className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="flex gap-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40 h-12">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Busy">Busy</SelectItem>
                  <SelectItem value="Not Available">Not Available</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                variant="outline" 
                className="h-12 px-6 border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 flex items-center gap-2"
              >
                <Filter className="h-4 w-4" />
                More Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Faculty Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFaculty.map((facultyMember) => {
          const availability = availabilityData.find(a => a.faculty_id === facultyMember.faculty_id);
          const department = getDepartmentById(facultyMember.department_id);
          
          return (
            <Card key={facultyMember.faculty_id} id={`faculty-card-${facultyMember.faculty_id}`} className="border-0 shadow-lg bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group scroll-mt-6">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                      <span className="text-white font-bold">
                        {facultyMember.first_name[0]}{facultyMember.last_name[0]}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-slate-900 truncate">
                        {facultyMember.first_name} {facultyMember.last_name}
                      </h3>
                      <p className="text-sm text-slate-600 truncate">{department?.department_name}</p>
                      {availability?.office_location && (
                        <div className="flex items-center gap-1 mt-1">
                          <MapPin className="h-3 w-3 text-emerald-600 flex-shrink-0" />
                          <span className="text-xs text-emerald-700 font-medium truncate bg-emerald-50 px-2 py-0.5 rounded">
                            {availability.office_location}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  {availability && (
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <div className="flex items-center gap-1">
                        {getStatusIcon(availability.status)}
                        <Badge className={`${getStatusBadge(availability.status)} text-xs font-medium`}>
                          {availability.status}
                        </Badge>
                      </div>
                      <span className="text-xs text-slate-500">
                        {formatLastUpdated(availability.last_updated)}
                      </span>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Contact Information */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{facultyMember.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Phone className="h-4 w-4" />
                    <span>{facultyMember.phone_number}</span>
                  </div>
                </div>

                {/* Specializations */}
                {availability?.specializations && availability.specializations.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      Specializations
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {availability.specializations.slice(0, 2).map((spec, index) => (
                        <Badge key={index} variant="outline" className="text-xs bg-slate-50 text-slate-600 border-slate-200">
                          {spec}
                        </Badge>
                      ))}
                      {availability.specializations.length > 2 && (
                        <Badge variant="outline" className="text-xs bg-slate-50 text-slate-600 border-slate-200">
                          +{availability.specializations.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>
                )}

                {/* Next Available */}
                {availability?.next_available && availability.status !== 'Available' && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">
                        {availability.next_available}
                      </span>
                    </div>
                  </div>
                )}

                {/* Office Hours Preview */}
                {availability?.office_hours && availability.office_hours.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Office Hours
                    </h4>
                    <div className="text-xs text-slate-600 space-y-1">
                      {availability.office_hours.slice(0, 2).map((hours, index) => (
                        <div key={index} className="flex justify-between">
                          <span>{hours.day}:</span>
                          <span>{hours.start_time} - {hours.end_time}</span>
                        </div>
                      ))}
                      {availability.office_hours.length > 2 && (
                        <div className="text-blue-600 font-medium">
                          +{availability.office_hours.length - 2} more days
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Book Slot Buttons - Only for Students when Faculty is Available */}
                {currentUser.role === 'Student' && availability?.status === 'Available' && (
                  <div className="pt-4 border-t border-slate-200">
                    <h4 className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
                      <CalendarCheck className="h-4 w-4 text-blue-600" />
                      Book My Slot
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleBookSlot(facultyMember.faculty_id, 'Doubt Solving')}
                        className="w-full justify-start h-10 border-2 border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 group"
                      >
                        <HelpCircle className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                        <span className="font-medium">Doubt Solving</span>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleBookSlot(facultyMember.faculty_id, 'Assignment Submission')}
                        className="w-full justify-start h-10 border-2 border-purple-200 text-purple-700 hover:bg-purple-50 hover:border-purple-300 transition-all duration-200 group"
                      >
                        <FileText className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                        <span className="font-medium">Assignment Submission</span>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleBookSlot(facultyMember.faculty_id, 'Project Submission')}
                        className="w-full justify-start h-10 border-2 border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-200 group"
                      >
                        <FolderKanban className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                        <span className="font-medium">Project Submission</span>
                      </Button>
                    </div>
                  </div>
                )}

              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Booking Confirmation Toast */}
      {showBookingDialog && selectedBooking && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-in">
          <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-lg">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Slot Booked Successfully!</h4>
                  <p className="text-sm text-slate-600">
                    Your slot for <span className="font-medium text-slate-900">{selectedBooking.purpose}</span> has been booked.
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Faculty will be notified shortly.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Classroom Location Update Dialog */}
      <Dialog open={showClassroomDialog} onOpenChange={setShowClassroomDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-violet-600" />
              Update Classroom Location
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Classroom / Office Location
              </label>
              <Input
                placeholder="e.g., Room 301, CS Block"
                value={classroomInput}
                onChange={(e) => setClassroomInput(e.target.value)}
                className="border-2 border-slate-200 focus:border-violet-500"
              />
              <p className="text-xs text-slate-500">
                Students will be able to see your current location
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowClassroomDialog(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpdateClassroom}
              className="bg-gradient-to-r from-violet-500 to-purple-500 text-white hover:from-violet-600 hover:to-purple-600"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Office Hours Management Dialog */}
      <Dialog open={showOfficeHoursDialog} onOpenChange={setShowOfficeHoursDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-xl">
              <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              Manage Office Hours
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {editingOfficeHours.length === 0 ? (
              <div className="text-center py-8 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
                <Calendar className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 mb-2">No office hours set</p>
                <p className="text-sm text-slate-400 mb-4">Add your first office hour slot</p>
                <Button onClick={handleAddOfficeHour} className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white">
                  <Calendar className="h-4 w-4 mr-2" />
                  Add Office Hour
                </Button>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  {editingOfficeHours.map((hour, index) => (
                    <Card key={index} className="border-2 border-slate-200">
                      <CardContent className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                          <div>
                            <label className="text-xs font-medium text-slate-700 mb-1 block">Day</label>
                            <Select 
                              value={hour.day} 
                              onValueChange={(value) => handleUpdateOfficeHour(index, 'day', value)}
                            >
                              <SelectTrigger className="h-10">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Monday">Monday</SelectItem>
                                <SelectItem value="Tuesday">Tuesday</SelectItem>
                                <SelectItem value="Wednesday">Wednesday</SelectItem>
                                <SelectItem value="Thursday">Thursday</SelectItem>
                                <SelectItem value="Friday">Friday</SelectItem>
                                <SelectItem value="Saturday">Saturday</SelectItem>
                                <SelectItem value="Sunday">Sunday</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <label className="text-xs font-medium text-slate-700 mb-1 block">Start Time</label>
                            <Input 
                              type="time"
                              value={hour.start_time.replace(' AM', '').replace(' PM', '')}
                              onChange={(e) => {
                                const time = e.target.value;
                                const [hours, minutes] = time.split(':');
                                const hour12 = parseInt(hours) > 12 ? parseInt(hours) - 12 : parseInt(hours);
                                const ampm = parseInt(hours) >= 12 ? 'PM' : 'AM';
                                handleUpdateOfficeHour(index, 'start_time', `${hour12.toString().padStart(2, '0')}:${minutes} ${ampm}`);
                              }}
                              className="h-10"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-medium text-slate-700 mb-1 block">End Time</label>
                            <Input 
                              type="time"
                              value={hour.end_time.replace(' AM', '').replace(' PM', '')}
                              onChange={(e) => {
                                const time = e.target.value;
                                const [hours, minutes] = time.split(':');
                                const hour12 = parseInt(hours) > 12 ? parseInt(hours) - 12 : parseInt(hours);
                                const ampm = parseInt(hours) >= 12 ? 'PM' : 'AM';
                                handleUpdateOfficeHour(index, 'end_time', `${hour12.toString().padStart(2, '0')}:${minutes} ${ampm}`);
                              }}
                              className="h-10"
                            />
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleRemoveOfficeHour(index)}
                            className="h-10 border-red-200 text-red-700 hover:bg-red-50"
                          >
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Button 
                  variant="outline" 
                  onClick={handleAddOfficeHour}
                  className="w-full h-10 border-2 border-dashed border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Add Another Slot
                </Button>
              </>
            )}
            <div className="flex gap-3 pt-4 border-t border-slate-200">
              <Button 
                variant="outline" 
                onClick={() => setShowOfficeHoursDialog(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleSaveOfficeHours}
                className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Save Office Hours
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Empty State */}
      {filteredFaculty.length === 0 && (
        <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserCheck className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">No Faculty Found</h3>
            <p className="text-slate-600 mb-4">
              No faculty members match your current search criteria.
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setDepartmentFilter('all');
              }}
              className="hover:bg-emerald-50 hover:border-emerald-200"
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Faculty Directory Table */}
      <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm mt-8">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-gray-50 border-b border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-slate-500 to-gray-500 rounded-lg">
                <Users className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl">Faculty Directory</CardTitle>
                <p className="text-sm text-slate-600 mt-1">Complete list of all faculty members with current location and status</p>
              </div>
            </div>
            <Badge variant="outline" className="bg-white border-slate-300 text-slate-700 px-3 py-1">
              {filteredFaculty.length} {filteredFaculty.length === 1 ? 'Faculty' : 'Faculty'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="w-full">
            <div className="min-w-full">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-slate-50 border-b border-slate-200 font-semibold text-sm text-slate-700">
                <div className="col-span-4">Faculty Name</div>
                <div className="col-span-3">Department</div>
                <div className="col-span-3">Classroom/Office</div>
                <div className="col-span-2">Status</div>
              </div>

              {/* Table Body */}
              <div className="divide-y divide-slate-100">
                {filteredFaculty.map((facultyMember, index) => {
                  const availability = availabilityData.find(a => a.faculty_id === facultyMember.faculty_id);
                  const department = getDepartmentById(facultyMember.department_id);
                  
                  return (
                    <div 
                      key={facultyMember.faculty_id}
                      className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-blue-50/50 transition-colors duration-200 group cursor-pointer"
                      onClick={() => {
                        const element = document.getElementById(`faculty-card-${facultyMember.faculty_id}`);
                        element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                    >
                      {/* Faculty Name */}
                      <div className="col-span-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                          <span className="text-white font-bold text-sm">
                            {facultyMember.first_name[0]}{facultyMember.last_name[0]}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-slate-900 truncate">
                            {facultyMember.first_name} {facultyMember.last_name}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <Mail className="h-3 w-3 text-slate-400" />
                            <p className="text-xs text-slate-500 truncate">{facultyMember.email}</p>
                          </div>
                        </div>
                      </div>

                      {/* Department */}
                      <div className="col-span-3 flex items-center">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-slate-400 flex-shrink-0" />
                          <span className="text-sm text-slate-700 truncate">{department?.department_name || 'N/A'}</span>
                        </div>
                      </div>

                      {/* Classroom/Office */}
                      <div className="col-span-3 flex items-center">
                        {availability?.office_location ? (
                          <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                            <MapPin className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                            <span className="text-sm text-emerald-700 font-medium truncate">
                              {availability.office_location}
                            </span>
                          </div>
                        ) : (
                          <span className="text-sm text-slate-400 italic">Not specified</span>
                        )}
                      </div>

                      {/* Status */}
                      <div className="col-span-2 flex items-center">
                        {availability ? (
                          <div className="flex items-center gap-2">
                            {getStatusIcon(availability.status)}
                            <Badge className={`${getStatusBadge(availability.status)} text-xs font-medium`}>
                              {availability.status}
                            </Badge>
                          </div>
                        ) : (
                          <Badge variant="outline" className="text-xs">
                            Unknown
                          </Badge>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Empty state for filtered table */}
              {filteredFaculty.length === 0 && (
                <div className="px-6 py-12 text-center">
                  <Users className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500">No faculty members to display</p>
                  <p className="text-sm text-slate-400 mt-1">Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
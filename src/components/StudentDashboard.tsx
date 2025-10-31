import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { GraduationCap, BookOpen, User, Calendar, MapPin, Phone, Mail, Award } from 'lucide-react';
import { getStudentById, getCourseById, getDepartmentById, getAcademicYearById, courses } from '../data/mockData';
import { AuthUser } from '../types';

interface StudentDashboardProps {
  currentUser: AuthUser;
}

export function StudentDashboard({ currentUser }: StudentDashboardProps) {
  const student = currentUser.related_id ? getStudentById(currentUser.related_id) : null;
  const department = student ? getDepartmentById(student.department_id) : null;
  const primaryCourse = student ? getCourseById(student.course_id) : null;
  const academicYear = student ? getAcademicYearById(student.academic_year_id) : null;

  // Get all courses for the student's department
  const departmentCourses = student ? courses.filter(c => c.department_id === student.department_id && c.status === 'Active') : [];

  if (!student) {
    return (
      <div className="space-y-6 animate-slide-in">
        <Card className="border-0 shadow-lg bg-gradient-to-r from-red-50 to-red-100">
          <CardContent className="p-6">
            <div className="text-center">
              <h2 className="text-xl font-bold text-red-600 mb-2">Student Profile Not Found</h2>
              <p className="text-red-500">Unable to load student information. Please contact support.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-slide-in">
      {/* Welcome section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 p-8 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_50%)]"></div>
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome, {student.first_name}!</h1>
              <p className="text-white/90 text-lg">
                Here's your student dashboard and academic information
              </p>
            </div>
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
            <Calendar className="h-4 w-4 text-white/80" />
            <span className="text-sm text-white/90 font-medium">
              {academicYear ? `${academicYear.start_year}-${academicYear.end_year}` : 'N/A'}
            </span>
          </div>
        </div>
      </div>

      {/* Student Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <User className="h-6 w-6 text-white" />
              </div>
              <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 shadow-sm">
                {student.status}
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-600">Student ID</p>
              <p className="text-2xl font-bold text-slate-900">{student.student_id}</p>
              <p className="text-xs text-slate-500">Enrolled: {new Date(student.enrollment_date).toLocaleDateString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-purple-50 to-pink-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-600">Department</p>
              <p className="text-lg font-bold text-slate-900">{department?.department_name || 'N/A'}</p>
              <p className="text-xs text-slate-500">{department?.department_code}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-emerald-50 to-teal-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Award className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-600">Primary Course</p>
              <p className="text-lg font-bold text-slate-900">{primaryCourse?.course_name || 'N/A'}</p>
              <p className="text-xs text-slate-500">{primaryCourse?.course_code}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-orange-50 to-red-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Calendar className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-600">Academic Year</p>
              <p className="text-lg font-bold text-slate-900">
                {academicYear ? `${academicYear.start_year}-${academicYear.end_year}` : 'N/A'}
              </p>
              <p className="text-xs text-slate-500">Current Year</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Personal Information */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
                <User className="h-5 w-5 text-white" />
              </div>
              <span>Personal Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <Mail className="h-5 w-5 text-slate-500" />
                <div>
                  <p className="text-sm font-medium text-slate-600">Email</p>
                  <p className="font-semibold text-slate-900">{student.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <Phone className="h-5 w-5 text-slate-500" />
                <div>
                  <p className="text-sm font-medium text-slate-600">Phone</p>
                  <p className="font-semibold text-slate-900">{student.phone_number}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <MapPin className="h-5 w-5 text-slate-500" />
                <div>
                  <p className="text-sm font-medium text-slate-600">Address</p>
                  <p className="font-semibold text-slate-900 text-sm">{student.address}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <Calendar className="h-5 w-5 text-slate-500" />
                <div>
                  <p className="text-sm font-medium text-slate-600">Date of Birth</p>
                  <p className="font-semibold text-slate-900">
                    {new Date(student.date_of_birth).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Available Courses */}
        <Card className="xl:col-span-2 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span>Available Courses</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-lg border border-slate-200">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead className="font-semibold">Course Code</TableHead>
                    <TableHead className="font-semibold">Course Name</TableHead>
                    <TableHead className="font-semibold">Credits</TableHead>
                    <TableHead className="font-semibold">Schedule</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {departmentCourses.map((course) => (
                    <TableRow key={course.course_id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell className="font-bold text-violet-600">
                        {course.course_code}
                      </TableCell>
                      <TableCell className="font-semibold text-slate-900">
                        {course.course_name}
                      </TableCell>
                      <TableCell className="font-medium text-slate-700">
                        {course.credits}
                      </TableCell>
                      <TableCell className="font-medium text-slate-600">
                        {course.schedule}
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 shadow-sm font-medium">
                          {course.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
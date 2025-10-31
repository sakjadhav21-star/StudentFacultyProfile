import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Users, BookOpen, GraduationCap, Calendar, MapPin, Phone, Mail, Award } from 'lucide-react';
import { getFacultyById, getCourseById, getDepartmentById, courses, students } from '../data/mockData';
import { AuthUser } from '../types';

interface FacultyDashboardProps {
  currentUser: AuthUser;
}

export function FacultyDashboard({ currentUser }: FacultyDashboardProps) {
  const faculty = currentUser.related_id ? getFacultyById(currentUser.related_id) : null;
  const department = faculty ? getDepartmentById(faculty.department_id) : null;
  
  // Get courses taught by this faculty member
  const facultyCourses = faculty ? courses.filter(c => c.faculty_id === faculty.faculty_id && c.status === 'Active') : [];
  
  // Get students in faculty's courses
  const facultyStudents = facultyCourses.flatMap(course => 
    students.filter(s => s.course_id === course.course_id && s.status === 'Active')
  );

  if (!faculty) {
    return (
      <div className="space-y-6 animate-slide-in">
        <Card className="border-0 shadow-lg bg-gradient-to-r from-red-50 to-red-100">
          <CardContent className="p-6">
            <div className="text-center">
              <h2 className="text-xl font-bold text-red-600 mb-2">Faculty Profile Not Found</h2>
              <p className="text-red-500">Unable to load faculty information. Please contact support.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-slide-in">
      {/* Welcome section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-8 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_50%)]"></div>
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
              <Users className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome, Prof. {faculty.last_name}!</h1>
              <p className="text-white/90 text-lg">
                Manage your courses and view student information
              </p>
            </div>
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
            <Award className="h-4 w-4 text-white/80" />
            <span className="text-sm text-white/90 font-medium">
              {faculty.position}
            </span>
          </div>
        </div>
      </div>

      {/* Faculty Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-emerald-50 to-teal-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-600">Active Courses</p>
              <p className="text-3xl font-bold text-slate-900">{facultyCourses.length}</p>
              <p className="text-xs text-slate-500">This semester</p>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-600">Total Students</p>
              <p className="text-3xl font-bold text-slate-900">{facultyStudents.length}</p>
              <p className="text-xs text-slate-500">Active enrollments</p>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-purple-50 to-pink-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-600">Department</p>
              <p className="text-lg font-bold text-slate-900">{department?.department_name || 'N/A'}</p>
              <p className="text-xs text-slate-500">{department?.department_code}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Faculty Information */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg">
                <Users className="h-5 w-5 text-white" />
              </div>
              <span>Faculty Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <Mail className="h-5 w-5 text-slate-500" />
                <div>
                  <p className="text-sm font-medium text-slate-600">Email</p>
                  <p className="font-semibold text-slate-900">{faculty.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <Phone className="h-5 w-5 text-slate-500" />
                <div>
                  <p className="text-sm font-medium text-slate-600">Phone</p>
                  <p className="font-semibold text-slate-900">{faculty.phone_number}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <Award className="h-5 w-5 text-slate-500" />
                <div>
                  <p className="text-sm font-medium text-slate-600">Position</p>
                  <p className="font-semibold text-slate-900">{faculty.position}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <Calendar className="h-5 w-5 text-slate-500" />
                <div>
                  <p className="text-sm font-medium text-slate-600">Hire Date</p>
                  <p className="font-semibold text-slate-900">
                    {new Date(faculty.hire_date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* My Courses */}
        <Card className="xl:col-span-2 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span>My Courses</span>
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
                    <TableHead className="font-semibold">Enrolled</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {facultyCourses.map((course) => {
                    const enrolledCount = students.filter(s => s.course_id === course.course_id && s.status === 'Active').length;
                    return (
                      <TableRow key={course.course_id} className="hover:bg-slate-50/50 transition-colors">
                        <TableCell className="font-bold text-emerald-600">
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
                          <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0 shadow-sm font-medium">
                            {enrolledCount} students
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* My Students */}
      {facultyStudents.length > 0 && (
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span>My Students</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-lg border border-slate-200">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead className="font-semibold">Student ID</TableHead>
                    <TableHead className="font-semibold">Name</TableHead>
                    <TableHead className="font-semibold">Email</TableHead>
                    <TableHead className="font-semibold">Course</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {facultyStudents.map((student) => {
                    const studentCourse = getCourseById(student.course_id);
                    return (
                      <TableRow key={student.student_id} className="hover:bg-slate-50/50 transition-colors">
                        <TableCell className="font-bold text-purple-600">
                          {student.student_id}
                        </TableCell>
                        <TableCell className="font-semibold text-slate-900">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-sm">
                              <span className="text-white font-bold text-xs">
                                {student.first_name[0]}{student.last_name[0]}
                              </span>
                            </div>
                            {student.first_name} {student.last_name}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium text-slate-600">
                          {student.email}
                        </TableCell>
                        <TableCell className="font-medium text-slate-700">
                          {studentCourse?.course_name || 'N/A'}
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 shadow-sm font-medium">
                            {student.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
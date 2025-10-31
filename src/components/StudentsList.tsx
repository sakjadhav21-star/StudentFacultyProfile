import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Plus, Search, Edit, Trash2, Users, Filter, GraduationCap } from 'lucide-react';
import { Student } from '../types';
import { students, getDepartmentById, getCourseById, getAcademicYearById } from '../data/mockData';
import { toast } from 'sonner@2.0.3';

interface StudentsListProps {
  onCreateStudent: () => void;
  onEditStudent: (student: Student) => void;
}

export function StudentsList({ onCreateStudent, onEditStudent }: StudentsListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [, setUpdateTrigger] = useState(0);

  const handleMarkAsGraduated = (student: Student) => {
    const studentIndex = students.findIndex(s => s.student_id === student.student_id);
    if (studentIndex !== -1) {
      students[studentIndex].status = 'Graduated';
      toast.success(`${student.first_name} ${student.last_name} has been marked as graduated`);
      // Force re-render
      setUpdateTrigger(prev => prev + 1);
    }
  };

  const filteredStudents = students.filter(
    (student) =>
      student.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.student_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants = {
      Active: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 shadow-sm',
      Inactive: 'bg-gradient-to-r from-slate-400 to-gray-400 text-white border-0 shadow-sm',
      Graduated: 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-0 shadow-sm',
      Suspended: 'bg-gradient-to-r from-red-500 to-rose-500 text-white border-0 shadow-sm',
    };
    return variants[status as keyof typeof variants] || variants.Active;
  };

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-lg">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Students</h2>
              <p className="text-slate-600">Manage student records and information</p>
            </div>
          </div>
        </div>
        <Button 
          onClick={onCreateStudent} 
          className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] flex items-center gap-2 h-12 px-6"
        >
          <Plus className="h-4 w-4" />
          Add Student
        </Button>
      </div>

      {/* Search and filters */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-12 bg-white border-slate-200 focus:border-violet-500 focus:ring-violet-500/20 transition-all duration-200"
              />
            </div>
            <Button 
              variant="outline" 
              className="h-12 px-6 border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Students table */}
      <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-bold text-slate-900">
              All Students ({filteredStudents.length})
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-white/80 text-slate-600 border-slate-300 font-medium">
                {students.filter(s => s.status === 'Active').length} Active
              </Badge>
              <Badge variant="outline" className="bg-white/80 text-slate-600 border-slate-300 font-medium">
                {students.filter(s => s.status === 'Graduated').length} Graduated
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50/80">
                <TableRow className="hover:bg-slate-100/50">
                  <TableHead className="font-semibold text-slate-700 py-4">Student ID</TableHead>
                  <TableHead className="font-semibold text-slate-700">Name</TableHead>
                  <TableHead className="font-semibold text-slate-700">Email</TableHead>
                  <TableHead className="font-semibold text-slate-700">Phone</TableHead>
                  <TableHead className="font-semibold text-slate-700">Gender</TableHead>
                  <TableHead className="font-semibold text-slate-700">Status</TableHead>
                  <TableHead className="font-semibold text-slate-700">Course</TableHead>
                  <TableHead className="font-semibold text-slate-700">Department</TableHead>
                  <TableHead className="font-semibold text-slate-700">Academic Year</TableHead>
                  <TableHead className="text-right font-semibold text-slate-700">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student, index) => {
                  const department = getDepartmentById(student.department_id);
                  const course = getCourseById(student.course_id);
                  const academicYear = getAcademicYearById(student.academic_year_id);
                  
                  return (
                    <TableRow 
                      key={student.student_id} 
                      className="hover:bg-slate-50/80 transition-all duration-200 border-b border-slate-100 group"
                    >
                      <TableCell className="font-bold text-violet-600 py-4">
                        {student.student_id}
                      </TableCell>
                      <TableCell className="font-semibold text-slate-900">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full flex items-center justify-center shadow-sm">
                            <span className="text-white font-bold text-xs">
                              {student.first_name[0]}{student.last_name[0]}
                            </span>
                          </div>
                          {student.first_name} {student.last_name}
                        </div>
                      </TableCell>
                      <TableCell className="text-slate-600 font-medium">{student.email}</TableCell>
                      <TableCell className="text-slate-600 font-medium">{student.phone_number}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-slate-50 text-slate-600 border-slate-200 font-medium">
                          {student.gender}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={`font-medium px-3 py-1 ${getStatusBadge(student.status)}`}>
                          {student.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-700 font-medium">
                        {course?.course_name || 'N/A'}
                      </TableCell>
                      <TableCell className="text-slate-700 font-medium">
                        {department?.department_name || 'N/A'}
                      </TableCell>
                      <TableCell className="text-slate-700 font-medium">
                        {academicYear ? `${academicYear.start_year}-${academicYear.end_year}` : 'N/A'}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center gap-2 justify-end opacity-70 group-hover:opacity-100 transition-opacity duration-200">
                          {student.status === 'Active' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleMarkAsGraduated(student)}
                              className="h-8 w-8 p-0 hover:bg-emerald-50 hover:text-emerald-600 transition-all duration-200 rounded-lg"
                              title="Mark as Graduated"
                            >
                              <GraduationCap className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onEditStudent(student)}
                            className="h-8 w-8 p-0 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 rounded-lg"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 transition-all duration-200 rounded-lg"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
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
  );
}

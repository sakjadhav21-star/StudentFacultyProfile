import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Plus, Search, Edit, Trash2, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Faculty } from '../types';
import { faculty, getDepartmentById } from '../data/mockData';
import { toast } from 'sonner@2.0.3';

interface FacultyListProps {
  onCreateFaculty: () => void;
  onEditFaculty: (faculty: Faculty) => void;
}

interface FacultyAvailabilityStatus {
  faculty_id: string;
  status: 'Available' | 'Busy' | 'Not Available';
}

// Mock availability data that will be maintained
const facultyAvailability: { [key: string]: 'Available' | 'Busy' | 'Not Available' } = {
  'F001': 'Available',
  'F002': 'Busy',
  'F003': 'Not Available',
  'F004': 'Available'
};

export function FacultyList({ onCreateFaculty, onEditFaculty }: FacultyListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);
  const [isAvailabilityDialogOpen, setIsAvailabilityDialogOpen] = useState(false);
  const [, setUpdateTrigger] = useState(0);

  const filteredFaculty = faculty.filter(
    (member) =>
      member.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.faculty_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUpdateAvailability = (facultyId: string, status: 'Available' | 'Busy' | 'Not Available') => {
    facultyAvailability[facultyId] = status;
    const facultyMember = faculty.find(f => f.faculty_id === facultyId);
    if (facultyMember) {
      toast.success(`${facultyMember.first_name} ${facultyMember.last_name}'s availability updated to ${status}`);
    }
    setIsAvailabilityDialogOpen(false);
    setUpdateTrigger(prev => prev + 1);
  };

  const openAvailabilityDialog = (member: Faculty) => {
    setSelectedFaculty(member);
    setIsAvailabilityDialogOpen(true);
  };

  const getAvailabilityStatus = (facultyId: string): 'Available' | 'Busy' | 'Not Available' => {
    return facultyAvailability[facultyId] || 'Not Available';
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      Active: 'bg-green-100 text-green-800 border-green-200',
      Inactive: 'bg-gray-100 text-gray-800 border-gray-200',
      'On Leave': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    };
    return variants[status as keyof typeof variants] || variants.Active;
  };

  const getAvailabilityBadge = (status: 'Available' | 'Busy' | 'Not Available') => {
    const variants = {
      'Available': 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 shadow-sm',
      'Busy': 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 shadow-sm',
      'Not Available': 'bg-gradient-to-r from-red-500 to-rose-500 text-white border-0 shadow-sm',
    };
    return variants[status];
  };

  const getAvailabilityIcon = (status: 'Available' | 'Busy' | 'Not Available') => {
    switch (status) {
      case 'Available':
        return <CheckCircle className="h-4 w-4 mr-1" />;
      case 'Busy':
        return <Clock className="h-4 w-4 mr-1" />;
      case 'Not Available':
        return <XCircle className="h-4 w-4 mr-1" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Faculty</h2>
          <p className="text-muted-foreground">Manage faculty members and their availability</p>
        </div>
        <Button onClick={onCreateFaculty} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Faculty
        </Button>
      </div>

      {/* Search and filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search faculty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Faculty table */}
      <Card>
        <CardHeader>
          <CardTitle>All Faculty Members ({filteredFaculty.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Faculty ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Gender</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Availability</TableHead>
                <TableHead>Department</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredFaculty.map((member) => {
                const department = getDepartmentById(member.department_id);
                const availability = getAvailabilityStatus(member.faculty_id);
                
                return (
                  <TableRow key={member.faculty_id}>
                    <TableCell className="font-medium">{member.faculty_id}</TableCell>
                    <TableCell>
                      {member.first_name} {member.last_name}
                    </TableCell>
                    <TableCell>{member.email}</TableCell>
                    <TableCell>{member.gender}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusBadge(member.status)}
                      >
                        {member.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openAvailabilityDialog(member)}
                        className="h-auto p-0"
                      >
                        <Badge className={`font-medium px-3 py-1 ${getAvailabilityBadge(availability)} hover:opacity-80 transition-opacity cursor-pointer`}>
                          <span className="flex items-center">
                            {getAvailabilityIcon(availability)}
                            {availability}
                          </span>
                        </Badge>
                      </Button>
                    </TableCell>
                    <TableCell>{department?.department_name || 'N/A'}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEditFaculty(member)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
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
        </CardContent>
      </Card>

      {/* Availability Management Dialog */}
      <Dialog open={isAvailabilityDialogOpen} onOpenChange={setIsAvailabilityDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              Manage Availability - {selectedFaculty?.first_name} {selectedFaculty?.last_name}
            </DialogTitle>
          </DialogHeader>
          <div className="py-6 space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              Update the availability status for this faculty member:
            </p>
            <div className="grid gap-3">
              <Button
                onClick={() => selectedFaculty && handleUpdateAvailability(selectedFaculty.faculty_id, 'Available')}
                className="w-full h-16 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg justify-start px-6"
              >
                <CheckCircle className="h-5 w-5 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">Available</div>
                  <div className="text-xs opacity-90">Faculty is available for consultation</div>
                </div>
              </Button>
              
              <Button
                onClick={() => selectedFaculty && handleUpdateAvailability(selectedFaculty.faculty_id, 'Busy')}
                className="w-full h-16 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg justify-start px-6"
              >
                <Clock className="h-5 w-5 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">Busy</div>
                  <div className="text-xs opacity-90">Faculty is currently occupied</div>
                </div>
              </Button>
              
              <Button
                onClick={() => selectedFaculty && handleUpdateAvailability(selectedFaculty.faculty_id, 'Not Available')}
                className="w-full h-16 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white shadow-lg justify-start px-6"
              >
                <XCircle className="h-5 w-5 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">Not Available</div>
                  <div className="text-xs opacity-90">Faculty is not available</div>
                </div>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

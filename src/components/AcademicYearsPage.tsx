import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { AcademicYear } from '../types';
import { academicYears } from '../data/mockData';
import { toast } from 'sonner@2.0.3';

export function AcademicYearsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingYear, setEditingYear] = useState<AcademicYear | null>(null);
  const [, setUpdateTrigger] = useState(0);
  const [formData, setFormData] = useState({
    start_year: '',
    end_year: '',
    status: 'Inactive' as const,
  });

  const handleToggleStatus = (year: AcademicYear) => {
    const yearIndex = academicYears.findIndex(y => y.academic_year_id === year.academic_year_id);
    if (yearIndex !== -1) {
      const newStatus: 'Active' | 'Inactive' = academicYears[yearIndex].status === 'Active' ? 'Inactive' : 'Active';
      academicYears[yearIndex].status = newStatus;
      toast.success(`Academic Year ${year.start_year}-${year.end_year} status changed to ${newStatus}`);
      setUpdateTrigger(prev => prev + 1);
    }
  };

  const handleCreate = () => {
    setEditingYear(null);
    setFormData({ start_year: '', end_year: '', status: 'Inactive' });
    setIsDialogOpen(true);
  };

  const handleEdit = (year: AcademicYear) => {
    setEditingYear(year);
    setFormData({
      start_year: year.start_year.toString(),
      end_year: year.end_year.toString(),
      status: year.status,
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    // In a real app, this would save to the database
    console.log('Saving academic year:', formData);
    setIsDialogOpen(false);
    setEditingYear(null);
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      Active: 'bg-green-100 text-green-800 border-green-200',
      Inactive: 'bg-gray-100 text-gray-800 border-gray-200',
    };
    return variants[status as keyof typeof variants] || variants.Inactive;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Academic Years</h2>
          <p className="text-muted-foreground">Manage academic year periods (Click status to toggle Active/Inactive)</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleCreate} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Academic Year
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingYear ? 'Edit Academic Year' : 'Create New Academic Year'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="start_year">Start Year *</Label>
                  <Input
                    id="start_year"
                    type="number"
                    value={formData.start_year}
                    onChange={(e) => setFormData(prev => ({ ...prev, start_year: e.target.value }))}
                    placeholder="2024"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end_year">End Year *</Label>
                  <Input
                    id="end_year"
                    type="number"
                    value={formData.end_year}
                    onChange={(e) => setFormData(prev => ({ ...prev, end_year: e.target.value }))}
                    placeholder="2025"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status *</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value: 'Active' | 'Inactive') => 
                    setFormData(prev => ({ ...prev, status: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
              >
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                {editingYear ? 'Update' : 'Create'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Academic Years table */}
      <Card>
        <CardHeader>
          <CardTitle>All Academic Years ({academicYears.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Year ID</TableHead>
                <TableHead>Academic Year</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {academicYears.map((year) => (
                <TableRow key={year.academic_year_id}>
                  <TableCell className="font-medium">{year.academic_year_id}</TableCell>
                  <TableCell>{year.start_year} - {year.end_year}</TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleStatus(year)}
                      className="h-auto p-0 hover:bg-transparent"
                    >
                      <Badge
                        variant="outline"
                        className={`${getStatusBadge(year.status)} hover:opacity-80 transition-opacity cursor-pointer`}
                      >
                        {year.status}
                      </Badge>
                    </Button>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center gap-2 justify-end">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(year)}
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
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

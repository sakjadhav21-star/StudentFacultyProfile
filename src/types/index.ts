export interface Student {
  student_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  date_of_birth: string;
  gender: 'Male' | 'Female' | 'Other';
  address: string;
  enrollment_date: string;
  status: 'Active' | 'Inactive' | 'Graduated' | 'Suspended';
  course_id: string;
  department_id: string;
  academic_year_id: string;
}

export interface Faculty {
  faculty_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  date_of_birth: string;
  gender: 'Male' | 'Female' | 'Other';
  address: string;
  hire_date: string;
  status: 'Active' | 'Inactive' | 'On Leave';
  position: string;
  department_id: string;
  salary?: number;
  classroom?: string;
}

export interface Course {
  course_id: string;
  course_name: string;
  course_code: string;
  description: string;
  credits: number;
  department_id: string;
  faculty_id: string;
  status: 'Active' | 'Inactive';
  schedule: string;
  semester: string;
}

export interface Department {
  department_id: string;
  department_name: string;
  department_code: string;
  head_of_department: string;
  established_date: string;
  description: string;
  status: 'Active' | 'Inactive';
}

export interface AcademicYear {
  academic_year_id: string;
  start_year: number;
  end_year: number;
  status: 'Active' | 'Inactive';
}

export interface Activity {
  id: string;
  type: 'student' | 'faculty' | 'course';
  action: 'created' | 'updated' | 'deleted';
  description: string;
  timestamp: Date;
}

export interface User {
  user_id: string;
  username: string;
  password: string;
  role: 'Admin' | 'Faculty' | 'Student';
  first_name: string;
  last_name: string;
  email: string;
  status: 'Active' | 'Inactive';
  created_date: string;
  related_id?: string; // Links to student_id or faculty_id
}

export interface AuthUser {
  user_id: string;
  username: string;
  role: 'Admin' | 'Faculty' | 'Student';
  first_name: string;
  last_name: string;
  email: string;
  related_id?: string;
}
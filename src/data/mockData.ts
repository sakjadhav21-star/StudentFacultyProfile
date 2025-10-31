import { Student, Faculty, Course, Department, AcademicYear, Activity, User } from '../types';

export const users: User[] = [
  {
    user_id: 'U001',
    username: 'admin',
    password: 'admin',
    role: 'Admin',
    first_name: 'System',
    last_name: 'Administrator',
    email: 'admin@vit.edu.in',
    status: 'Active',
    created_date: '2024-01-01'
  },
  {
    user_id: 'U002',
    username: 'john.doe',
    password: 'faculty123',
    role: 'Faculty',
    first_name: 'John',
    last_name: 'Doe',
    email: 'john.doe@vit.edu.in',
    status: 'Active',
    created_date: '2024-01-15',
    related_id: 'F001'
  },
  {
    user_id: 'U003',
    username: 'jane.smith',
    password: 'faculty123',
    role: 'Faculty',
    first_name: 'Jane',
    last_name: 'Smith',
    email: 'jane.smith@vit.edu.in',
    status: 'Active',
    created_date: '2024-01-20',
    related_id: 'F002'
  },
  {
    user_id: 'U004',
    username: 'alice.johnson',
    password: 'student123',
    role: 'Student',
    first_name: 'Alice',
    last_name: 'Johnson',
    email: 'alice.johnson@vit.edu.in',
    status: 'Active',
    created_date: '2024-02-01',
    related_id: 'S001'
  },
  {
    user_id: 'U005',
    username: 'bob.wilson',
    password: 'student123',
    role: 'Student',
    first_name: 'Bob',
    last_name: 'Wilson',
    email: 'bob.wilson@vit.edu.in',
    status: 'Active',
    created_date: '2024-02-05',
    related_id: 'S002'
  },
  {
    user_id: 'U006',
    username: 'sakshi.jadhav@vit.edu.in',
    password: '2105',
    role: 'Faculty',
    first_name: 'Sakshi',
    last_name: 'Jadhav',
    email: 'sakshi.jadhav@vit.edu.in',
    status: 'Active',
    created_date: '2024-02-10',
    related_id: 'F004'
  },
  {
    user_id: 'U007',
    username: 'sak.jadhav.21@vit.edu.in',
    password: 'Sakshi@2105',
    role: 'Student',
    first_name: 'Sakshi',
    last_name: 'Jadhav',
    email: 'sak.jadhav.21@vit.edu.in',
    status: 'Active',
    created_date: '2024-02-12',
    related_id: 'S005'
  },
  {
    user_id: 'U008',
    username: 'rajesh.verma@vit.edu.in',
    password: 'faculty123',
    role: 'Faculty',
    first_name: 'Rajesh',
    last_name: 'Verma',
    email: 'rajesh.verma@vit.edu.in',
    status: 'Active',
    created_date: '2024-03-01',
    related_id: 'F005'
  },
  {
    user_id: 'U009',
    username: 'meera.krishnan@vit.edu.in',
    password: 'faculty123',
    role: 'Faculty',
    first_name: 'Meera',
    last_name: 'Krishnan',
    email: 'meera.krishnan@vit.edu.in',
    status: 'Active',
    created_date: '2024-03-05',
    related_id: 'F006'
  },
  {
    user_id: 'U010',
    username: 'arjun.shetty@vit.edu.in',
    password: 'faculty123',
    role: 'Faculty',
    first_name: 'Arjun',
    last_name: 'Shetty',
    email: 'arjun.shetty@vit.edu.in',
    status: 'Active',
    created_date: '2024-03-10',
    related_id: 'F007'
  },
  {
    user_id: 'U011',
    username: 'divya.menon@vit.edu.in',
    password: 'faculty123',
    role: 'Faculty',
    first_name: 'Divya',
    last_name: 'Menon',
    email: 'divya.menon@vit.edu.in',
    status: 'Active',
    created_date: '2024-03-15',
    related_id: 'F008'
  },
  {
    user_id: 'U012',
    username: 'suresh.pillai@vit.edu.in',
    password: 'faculty123',
    role: 'Faculty',
    first_name: 'Suresh',
    last_name: 'Pillai',
    email: 'suresh.pillai@vit.edu.in',
    status: 'Active',
    created_date: '2024-03-20',
    related_id: 'F009'
  },
  {
    user_id: 'U013',
    username: 'lakshmi.rao@vit.edu.in',
    password: 'faculty123',
    role: 'Faculty',
    first_name: 'Lakshmi',
    last_name: 'Rao',
    email: 'lakshmi.rao@vit.edu.in',
    status: 'Active',
    created_date: '2024-03-25',
    related_id: 'F010'
  },
  {
    user_id: 'U014',
    username: 'aditya.chopra@vit.edu.in',
    password: 'faculty123',
    role: 'Faculty',
    first_name: 'Aditya',
    last_name: 'Chopra',
    email: 'aditya.chopra@vit.edu.in',
    status: 'Active',
    created_date: '2024-04-01',
    related_id: 'F011'
  },
  {
    user_id: 'U015',
    username: 'kavya.nambiar@vit.edu.in',
    password: 'faculty123',
    role: 'Faculty',
    first_name: 'Kavya',
    last_name: 'Nambiar',
    email: 'kavya.nambiar@vit.edu.in',
    status: 'Active',
    created_date: '2024-04-05',
    related_id: 'F012'
  },
  {
    user_id: 'U016',
    username: 'sanjay.bhat@vit.edu.in',
    password: 'faculty123',
    role: 'Faculty',
    first_name: 'Sanjay',
    last_name: 'Bhat',
    email: 'sanjay.bhat@vit.edu.in',
    status: 'Active',
    created_date: '2024-04-10',
    related_id: 'F013'
  },
  {
    user_id: 'U017',
    username: 'pooja.kulkarni@vit.edu.in',
    password: 'faculty123',
    role: 'Faculty',
    first_name: 'Pooja',
    last_name: 'Kulkarni',
    email: 'pooja.kulkarni@vit.edu.in',
    status: 'Active',
    created_date: '2024-04-15',
    related_id: 'F014'
  }
];

export const departments: Department[] = [
  {
    department_id: 'D001',
    department_name: 'Computer Science',
    department_code: 'CS',
    head_of_department: 'Dr. John Doe',
    established_date: '1995-09-01',
    description: 'Department of Computer Science and Engineering',
    status: 'Active'
  },
  {
    department_id: 'D002',
    department_name: 'Mathematics',
    department_code: 'MATH',
    head_of_department: 'Dr. Jane Smith',
    established_date: '1990-08-15',
    description: 'Department of Mathematics and Statistics',
    status: 'Active'
  },
  {
    department_id: 'D003',
    department_name: 'Business Administration',
    department_code: 'BA',
    head_of_department: 'Dr. Michael Brown',
    established_date: '2000-01-10',
    description: 'School of Business Administration',
    status: 'Active'
  },
  {
    department_id: 'D004',
    department_name: 'Information Technology',
    department_code: 'IT',
    head_of_department: 'Dr. Sakshi Jadhav',
    established_date: '2010-07-01',
    description: 'Department of Information Technology and Systems',
    status: 'Active'
  }
];

export const academicYears: AcademicYear[] = [
  {
    academic_year_id: 'AY001',
    start_year: 2023,
    end_year: 2024,
    status: 'Inactive'
  },
  {
    academic_year_id: 'AY002',
    start_year: 2024,
    end_year: 2025,
    status: 'Active'
  },
  {
    academic_year_id: 'AY003',
    start_year: 2025,
    end_year: 2026,
    status: 'Inactive'
  }
];

export const faculty: Faculty[] = [
  {
    faculty_id: 'F001',
    first_name: 'John',
    last_name: 'Doe',
    email: 'john.doe@vit.edu.in',
    phone_number: '+91-9876543210',
    date_of_birth: '1980-05-15',
    gender: 'Male',
    address: '123 University Ave, Vellore, Tamil Nadu 632014',
    hire_date: '2015-08-15',
    status: 'Active',
    position: 'Associate Professor',
    department_id: 'D001',
    salary: 85000,
    classroom: 'Room 301, CS Block'
  },
  {
    faculty_id: 'F002',
    first_name: 'Jane',
    last_name: 'Smith',
    email: 'jane.smith@vit.edu.in',
    phone_number: '+91-9876543211',
    date_of_birth: '1975-12-08',
    gender: 'Female',
    address: '456 College St, Vellore, Tamil Nadu 632014',
    hire_date: '2012-01-20',
    status: 'Active',
    position: 'Professor',
    department_id: 'D002',
    salary: 95000,
    classroom: 'Room 205, Math Building'
  },
  {
    faculty_id: 'F003',
    first_name: 'Michael',
    last_name: 'Brown',
    email: 'michael.brown@vit.edu.in',
    phone_number: '+91-9876543212',
    date_of_birth: '1978-03-22',
    gender: 'Male',
    address: '789 Campus Rd, Vellore, Tamil Nadu 632014',
    hire_date: '2018-09-01',
    status: 'Active',
    position: 'Assistant Professor',
    department_id: 'D003',
    salary: 75000,
    classroom: 'Room 410, Business Block'
  },
  {
    faculty_id: 'F004',
    first_name: 'Sakshi',
    last_name: 'Jadhav',
    email: 'sakshi.jadhav@vit.edu.in',
    phone_number: '+91-9876543213',
    date_of_birth: '1985-03-15',
    gender: 'Female',
    address: '456 Tech Park, Vellore, Tamil Nadu 632014',
    hire_date: '2020-07-01',
    status: 'Active',
    position: 'Assistant Professor',
    department_id: 'D004',
    salary: 80000,
    classroom: 'Room 108, IT Block'
  },
  {
    faculty_id: 'F005',
    first_name: 'Rajesh',
    last_name: 'Verma',
    email: 'rajesh.verma@vit.edu.in',
    phone_number: '+91-9876543214',
    date_of_birth: '1977-06-20',
    gender: 'Male',
    address: '101 Faculty Quarters, Vellore, Tamil Nadu 632014',
    hire_date: '2013-06-15',
    status: 'Active',
    position: 'Professor',
    department_id: 'D001',
    salary: 98000,
    classroom: 'Room 215, CS Block'
  },
  {
    faculty_id: 'F006',
    first_name: 'Meera',
    last_name: 'Krishnan',
    email: 'meera.krishnan@vit.edu.in',
    phone_number: '+91-9876543215',
    date_of_birth: '1982-09-12',
    gender: 'Female',
    address: '202 Faculty Apartments, Vellore, Tamil Nadu 632014',
    hire_date: '2016-08-20',
    status: 'Active',
    position: 'Associate Professor',
    department_id: 'D002',
    salary: 88000,
    classroom: 'Room 310, Math Building'
  },
  {
    faculty_id: 'F007',
    first_name: 'Arjun',
    last_name: 'Shetty',
    email: 'arjun.shetty@vit.edu.in',
    phone_number: '+91-9876543216',
    date_of_birth: '1984-11-05',
    gender: 'Male',
    address: '303 University Colony, Vellore, Tamil Nadu 632014',
    hire_date: '2019-01-10',
    status: 'Active',
    position: 'Assistant Professor',
    department_id: 'D003',
    salary: 76000,
    classroom: 'Room 502, Business Block'
  },
  {
    faculty_id: 'F008',
    first_name: 'Divya',
    last_name: 'Menon',
    email: 'divya.menon@vit.edu.in',
    phone_number: '+91-9876543217',
    date_of_birth: '1987-02-28',
    gender: 'Female',
    address: '404 Tech Avenue, Vellore, Tamil Nadu 632014',
    hire_date: '2021-03-15',
    status: 'Active',
    position: 'Assistant Professor',
    department_id: 'D004',
    salary: 78000,
    classroom: 'Room 203, IT Block'
  },
  {
    faculty_id: 'F009',
    first_name: 'Suresh',
    last_name: 'Pillai',
    email: 'suresh.pillai@vit.edu.in',
    phone_number: '+91-9876543218',
    date_of_birth: '1979-04-17',
    gender: 'Male',
    address: '505 Campus Road, Vellore, Tamil Nadu 632014',
    hire_date: '2014-07-01',
    status: 'Active',
    position: 'Associate Professor',
    department_id: 'D001',
    salary: 90000,
    classroom: 'Room 405, CS Block'
  },
  {
    faculty_id: 'F010',
    first_name: 'Lakshmi',
    last_name: 'Rao',
    email: 'lakshmi.rao@vit.edu.in',
    phone_number: '+91-9876543219',
    date_of_birth: '1981-07-22',
    gender: 'Female',
    address: '606 Academic Block, Vellore, Tamil Nadu 632014',
    hire_date: '2017-02-12',
    status: 'Active',
    position: 'Associate Professor',
    department_id: 'D002',
    salary: 86000,
    classroom: 'Room 112, Math Building'
  },
  {
    faculty_id: 'F011',
    first_name: 'Aditya',
    last_name: 'Chopra',
    email: 'aditya.chopra@vit.edu.in',
    phone_number: '+91-9876543220',
    date_of_birth: '1983-12-08',
    gender: 'Male',
    address: '707 Business Block, Vellore, Tamil Nadu 632014',
    hire_date: '2018-09-20',
    status: 'Active',
    position: 'Assistant Professor',
    department_id: 'D003',
    salary: 77000,
    classroom: 'Room 305, Business Block'
  },
  {
    faculty_id: 'F012',
    first_name: 'Kavya',
    last_name: 'Nambiar',
    email: 'kavya.nambiar@vit.edu.in',
    phone_number: '+91-9876543221',
    date_of_birth: '1986-05-14',
    gender: 'Female',
    address: '808 IT Park, Vellore, Tamil Nadu 632014',
    hire_date: '2020-11-05',
    status: 'Active',
    position: 'Assistant Professor',
    department_id: 'D004',
    salary: 79000,
    classroom: 'Room 401, IT Block'
  },
  {
    faculty_id: 'F013',
    first_name: 'Sanjay',
    last_name: 'Bhat',
    email: 'sanjay.bhat@vit.edu.in',
    phone_number: '+91-9876543222',
    date_of_birth: '1980-08-30',
    gender: 'Male',
    address: '909 Science Wing, Vellore, Tamil Nadu 632014',
    hire_date: '2015-04-18',
    status: 'Active',
    position: 'Associate Professor',
    department_id: 'D001',
    salary: 87000,
    classroom: 'Room 118, CS Block'
  },
  {
    faculty_id: 'F014',
    first_name: 'Pooja',
    last_name: 'Kulkarni',
    email: 'pooja.kulkarni@vit.edu.in',
    phone_number: '+91-9876543223',
    date_of_birth: '1988-10-25',
    gender: 'Female',
    address: '1010 Innovation Center, Vellore, Tamil Nadu 632014',
    hire_date: '2022-01-08',
    status: 'Active',
    position: 'Assistant Professor',
    department_id: 'D004',
    salary: 75000,
    classroom: 'Room 507, IT Block'
  }
];

export const courses: Course[] = [
  {
    course_id: 'C001',
    course_name: 'Data Structures and Algorithms',
    course_code: 'CS201',
    description: 'Introduction to fundamental data structures and algorithms',
    credits: 3,
    department_id: 'D001',
    faculty_id: 'F001',
    status: 'Active',
    schedule: 'Mon, Wed, Fri 10:00-11:00',
    semester: 'Fall 2024'
  },
  {
    course_id: 'C002',
    course_name: 'Discrete Mathematics',
    course_code: 'MATH301',
    description: 'Mathematical foundations for computer science',
    credits: 4,
    department_id: 'D002',
    faculty_id: 'F002',
    status: 'Active',
    schedule: 'Tue, Thu 14:00-16:00',
    semester: 'Fall 2024'
  },
  {
    course_id: 'C003',
    course_name: 'Business Analytics',
    course_code: 'BA401',
    description: 'Data-driven decision making in business',
    credits: 3,
    department_id: 'D003',
    faculty_id: 'F003',
    status: 'Active',
    schedule: 'Wed, Fri 13:00-14:30',
    semester: 'Fall 2024'
  },
  {
    course_id: 'C004',
    course_name: 'Database Management Systems',
    course_code: 'IT301',
    description: 'Design and implementation of database systems',
    credits: 4,
    department_id: 'D004',
    faculty_id: 'F004',
    status: 'Active',
    schedule: 'Mon, Wed 15:00-17:00',
    semester: 'Fall 2024'
  },
  {
    course_id: 'C005',
    course_name: 'Web Development',
    course_code: 'IT201',
    description: 'Full-stack web development using modern frameworks',
    credits: 3,
    department_id: 'D004',
    faculty_id: 'F004',
    status: 'Active',
    schedule: 'Tue, Thu 10:00-11:30',
    semester: 'Fall 2024'
  }
];

export const students: Student[] = [
  {
    student_id: 'S001',
    first_name: 'Alice',
    last_name: 'Johnson',
    email: 'alice.johnson@student.university.edu',
    phone_number: '+1-555-0201',
    date_of_birth: '2002-04-10',
    gender: 'Female',
    address: '321 Student Housing, Campus City, CC 54321',
    enrollment_date: '2024-08-25',
    status: 'Active',
    course_id: 'C001',
    department_id: 'D001',
    academic_year_id: 'AY002'
  },
  {
    student_id: 'S002',
    first_name: 'Bob',
    last_name: 'Wilson',
    email: 'bob.wilson@student.university.edu',
    phone_number: '+1-555-0202',
    date_of_birth: '2001-11-25',
    gender: 'Male',
    address: '654 Dormitory Lane, Campus City, CC 54322',
    enrollment_date: '2024-08-25',
    status: 'Active',
    course_id: 'C002',
    department_id: 'D002',
    academic_year_id: 'AY002'
  },
  {
    student_id: 'S003',
    first_name: 'Carol',
    last_name: 'Davis',
    email: 'carol.davis@student.university.edu',
    phone_number: '+1-555-0203',
    date_of_birth: '2003-07-15',
    gender: 'Female',
    address: '987 Residence Hall, Campus City, CC 54323',
    enrollment_date: '2024-08-25',
    status: 'Active',
    course_id: 'C003',
    department_id: 'D003',
    academic_year_id: 'AY002'
  },
  {
    student_id: 'S004',
    first_name: 'David',
    last_name: 'Miller',
    email: 'david.miller@student.university.edu',
    phone_number: '+1-555-0204',
    date_of_birth: '2000-09-30',
    gender: 'Male',
    address: '147 Graduate Housing, Campus City, CC 54324',
    enrollment_date: '2023-08-20',
    status: 'Graduated',
    course_id: 'C001',
    department_id: 'D001',
    academic_year_id: 'AY001'
  },
  {
    student_id: 'S005',
    first_name: 'Sakshi',
    last_name: 'Jadhav',
    email: 'sak.jadhav.21@vit.edu.in',
    phone_number: '+91-9876543224',
    date_of_birth: '2003-05-21',
    gender: 'Female',
    address: '789 Student Residency, Vellore, Tamil Nadu 632014',
    enrollment_date: '2024-08-25',
    status: 'Active',
    course_id: 'C004',
    department_id: 'D004',
    academic_year_id: 'AY002'
  },
  {
    student_id: 'S006',
    first_name: 'Rahul',
    last_name: 'Sharma',
    email: 'rahul.sharma@vit.edu.in',
    phone_number: '+91-9876543225',
    date_of_birth: '2002-01-10',
    gender: 'Male',
    address: '123 Hostel Block A, Vellore, Tamil Nadu 632014',
    enrollment_date: '2024-08-25',
    status: 'Active',
    course_id: 'C001',
    department_id: 'D001',
    academic_year_id: 'AY002'
  },
  {
    student_id: 'S007',
    first_name: 'Priya',
    last_name: 'Patel',
    email: 'priya.patel@vit.edu.in',
    phone_number: '+91-9876543226',
    date_of_birth: '2001-08-25',
    gender: 'Female',
    address: '456 Hostel Block B, Vellore, Tamil Nadu 632014',
    enrollment_date: '2023-08-20',
    status: 'Active',
    course_id: 'C002',
    department_id: 'D002',
    academic_year_id: 'AY002'
  },
  {
    student_id: 'S008',
    first_name: 'Amit',
    last_name: 'Kumar',
    email: 'amit.kumar@vit.edu.in',
    phone_number: '+91-9876543227',
    date_of_birth: '2002-06-14',
    gender: 'Male',
    address: '789 Hostel Block C, Vellore, Tamil Nadu 632014',
    enrollment_date: '2024-08-25',
    status: 'Active',
    course_id: 'C001',
    department_id: 'D001',
    academic_year_id: 'AY002'
  },
  {
    student_id: 'S009',
    first_name: 'Neha',
    last_name: 'Reddy',
    email: 'neha.reddy@vit.edu.in',
    phone_number: '+91-9876543228',
    date_of_birth: '2001-12-03',
    gender: 'Female',
    address: '234 Hostel Block D, Vellore, Tamil Nadu 632014',
    enrollment_date: '2023-08-20',
    status: 'Active',
    course_id: 'C003',
    department_id: 'D003',
    academic_year_id: 'AY002'
  },
  {
    student_id: 'S010',
    first_name: 'Vikram',
    last_name: 'Singh',
    email: 'vikram.singh@vit.edu.in',
    phone_number: '+91-9876543229',
    date_of_birth: '2002-04-18',
    gender: 'Male',
    address: '567 Hostel Block E, Vellore, Tamil Nadu 632014',
    enrollment_date: '2024-08-25',
    status: 'Active',
    course_id: 'C004',
    department_id: 'D004',
    academic_year_id: 'AY002'
  },
  {
    student_id: 'S011',
    first_name: 'Anjali',
    last_name: 'Gupta',
    email: 'anjali.gupta@vit.edu.in',
    phone_number: '+91-9876543230',
    date_of_birth: '2001-09-07',
    gender: 'Female',
    address: '890 Hostel Block F, Vellore, Tamil Nadu 632014',
    enrollment_date: '2023-08-20',
    status: 'Active',
    course_id: 'C002',
    department_id: 'D002',
    academic_year_id: 'AY002'
  },
  {
    student_id: 'S012',
    first_name: 'Rohan',
    last_name: 'Desai',
    email: 'rohan.desai@vit.edu.in',
    phone_number: '+91-9876543231',
    date_of_birth: '2002-02-28',
    gender: 'Male',
    address: '123 Hostel Block G, Vellore, Tamil Nadu 632014',
    enrollment_date: '2024-08-25',
    status: 'Active',
    course_id: 'C001',
    department_id: 'D001',
    academic_year_id: 'AY002'
  },
  {
    student_id: 'S013',
    first_name: 'Sneha',
    last_name: 'Iyer',
    email: 'sneha.iyer@vit.edu.in',
    phone_number: '+91-9876543232',
    date_of_birth: '2001-11-19',
    gender: 'Female',
    address: '456 Hostel Block H, Vellore, Tamil Nadu 632014',
    enrollment_date: '2023-08-20',
    status: 'Active',
    course_id: 'C003',
    department_id: 'D003',
    academic_year_id: 'AY002'
  },
  {
    student_id: 'S014',
    first_name: 'Karan',
    last_name: 'Mehta',
    email: 'karan.mehta@vit.edu.in',
    phone_number: '+91-9876543233',
    date_of_birth: '2002-07-05',
    gender: 'Male',
    address: '789 Hostel Block I, Vellore, Tamil Nadu 632014',
    enrollment_date: '2024-08-25',
    status: 'Active',
    course_id: 'C005',
    department_id: 'D004',
    academic_year_id: 'AY002'
  },
  {
    student_id: 'S015',
    first_name: 'Pooja',
    last_name: 'Nair',
    email: 'pooja.nair@vit.edu.in',
    phone_number: '+91-9876543234',
    date_of_birth: '2001-10-12',
    gender: 'Female',
    address: '234 Hostel Block J, Vellore, Tamil Nadu 632014',
    enrollment_date: '2023-08-20',
    status: 'Active',
    course_id: 'C002',
    department_id: 'D002',
    academic_year_id: 'AY002'
  }
];

export const recentActivities: Activity[] = [
  {
    id: 'A001',
    type: 'student',
    action: 'created',
    description: 'New student Sakshi Jadhav enrolled',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000) // 1 hour ago
  },
  {
    id: 'A002',
    type: 'faculty',
    action: 'created',
    description: 'New faculty member Sakshi Jadhav hired',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
  },
  {
    id: 'A003',
    type: 'student',
    action: 'created',
    description: 'New student Alice Johnson enrolled',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000) // 3 hours ago
  },
  {
    id: 'A004',
    type: 'faculty',
    action: 'updated',
    description: 'Faculty profile updated for John Doe',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000) // 4 hours ago
  },
  {
    id: 'A005',
    type: 'course',
    action: 'created',
    description: 'New course Database Management Systems added',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000) // 5 hours ago
  }
];

// Helper functions
export const getDepartmentById = (id: string): Department | undefined => {
  return departments.find(dept => dept.department_id === id);
};

export const getCourseById = (id: string): Course | undefined => {
  return courses.find(course => course.course_id === id);
};

export const getAcademicYearById = (id: string): AcademicYear | undefined => {
  return academicYears.find(year => year.academic_year_id === id);
};

export const getFacultyById = (id: string): Faculty | undefined => {
  return faculty.find(f => f.faculty_id === id);
};

export const getStudentById = (id: string): Student | undefined => {
  return students.find(s => s.student_id === id);
};

export const getUserByCredentials = (username: string, password: string): User | undefined => {
  return users.find(user => user.username === username && user.password === password && user.status === 'Active');
};
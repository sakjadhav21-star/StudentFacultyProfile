import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { GraduationCap, Eye, EyeOff, UserPlus } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import { users, students } from '../data/mockData';

interface LoginPageProps {
  onLogin: (username: string, password: string) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Sign-up form fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [address, setAddress] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login delay
    setTimeout(() => {
      onLogin(username, password);
      setIsLoading(false);
    }, 1000);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!email.endsWith('@vit.edu.in')) {
      toast.error('Please use a valid VIT email address (@vit.edu.in)');
      return;
    }
    
    if (!phoneNumber.startsWith('+91')) {
      toast.error('Please use an Indian phone number (+91)');
      return;
    }
    
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    
    // Check if email or username already exists
    const emailExists = users.some(u => u.email === email);
    const usernameExists = users.some(u => u.username === email);
    
    if (emailExists || usernameExists) {
      toast.error('An account with this email already exists');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate sign up delay
    setTimeout(() => {
      // Generate new IDs
      const newStudentId = `S${(students.length + 1).toString().padStart(3, '0')}`;
      const newUserId = `U${(users.length + 1).toString().padStart(3, '0')}`;
      
      // Create new student
      const newStudent = {
        student_id: newStudentId,
        first_name: firstName,
        last_name: lastName,
        email: email,
        phone_number: phoneNumber,
        date_of_birth: dateOfBirth,
        gender: gender,
        address: address || `VIT Campus, Vellore, Tamil Nadu 632014`,
        enrollment_date: new Date().toISOString().split('T')[0],
        status: 'Active' as const,
        course_id: 'C001', // Default course
        department_id: 'D001', // Default department
        academic_year_id: 'AY002' // Current academic year
      };
      
      // Create new user
      const newUser = {
        user_id: newUserId,
        username: email,
        password: password,
        role: 'Student' as const,
        first_name: firstName,
        last_name: lastName,
        email: email,
        status: 'Active' as const,
        created_date: new Date().toISOString().split('T')[0],
        related_id: newStudentId
      };
      
      // Add to mock data
      students.push(newStudent);
      users.push(newUser);
      
      toast.success('Account created successfully! Please sign in.');
      
      // Switch to login form
      setIsSignUp(false);
      setUsername(email);
      setPassword('');
      setIsLoading(false);
      
      // Reset form
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhoneNumber('');
      setDateOfBirth('');
      setAddress('');
      setConfirmPassword('');
    }, 1500);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-purple-500/10 to-fuchsia-500/20">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(156,146,172,0.1)_0%,transparent_50%)]"></div>
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(156,146,172,0.08)_0%,transparent_50%)]"></div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-violet-400/30 to-purple-400/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-fuchsia-400/30 to-pink-400/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-slide-in">
          {/* Glass card effect */}
          <Card className="glass-card border-0 shadow-2xl">
            <CardHeader className="space-y-4 text-center pb-8">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full blur-md opacity-75"></div>
                  <div className="relative bg-white p-4 rounded-full shadow-lg">
                    <GraduationCap className="h-8 w-8 text-violet-600" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <CardTitle className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                  {isSignUp ? 'Create Account' : 'Welcome Back'}
                </CardTitle>
                <p className="text-slate-600">
                  {isSignUp 
                    ? 'Sign up to access your Student Dashboard'
                    : 'Sign in to access your Student & Faculty Management Dashboard'
                  }
                </p>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {!isSignUp ? (
                // Login Form
                <>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="username" className="text-slate-700 font-medium">Username</Label>
                      <Input
                        id="username"
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="h-12 bg-white/80 border-slate-200 focus:border-violet-500 focus:ring-violet-500/20 transition-all duration-200"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-slate-700 font-medium">Password</Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-12 bg-white/80 border-slate-200 focus:border-violet-500 focus:ring-violet-500/20 pr-12 transition-all duration-200"
                          required
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-slate-100"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-slate-500" />
                          ) : (
                            <Eye className="h-4 w-4 text-slate-500" />
                          )}
                        </Button>
                      </div>
                    </div>
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-12 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02]"
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Signing in...
                        </div>
                      ) : (
                        'Sign In'
                      )}
                    </Button>
                  </form>
                  
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-slate-200" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-white px-2 text-slate-500">Demo Credentials</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg p-4 text-center space-y-1">
                    <p className="text-sm text-slate-600">For demonstration purposes:</p>
                    <div className="flex justify-center gap-4 text-sm">
                      <span className="inline-flex items-center gap-1">
                        <span className="font-medium text-violet-600">Username:</span>
                        <code className="bg-white px-2 py-1 rounded text-violet-700 font-mono">admin</code>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="font-medium text-violet-600">Password:</span>
                        <code className="bg-white px-2 py-1 rounded text-violet-700 font-mono">admin</code>
                      </span>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-slate-200" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-white px-2 text-slate-500">New Student?</span>
                    </div>
                  </div>
                  
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsSignUp(true)}
                    className="w-full h-12 border-2 border-violet-200 hover:border-violet-400 hover:bg-violet-50 text-violet-700 font-semibold rounded-lg transition-all duration-200"
                  >
                    <UserPlus className="h-5 w-5 mr-2" />
                    Create New Account
                  </Button>
                </>
              ) : (
                // Sign Up Form
                <>
                  <form onSubmit={handleSignUp} className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-slate-700 font-medium">First Name</Label>
                        <Input
                          id="firstName"
                          type="text"
                          placeholder="First name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="h-11 bg-white/80 border-slate-200 focus:border-violet-500 focus:ring-violet-500/20 transition-all duration-200"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-slate-700 font-medium">Last Name</Label>
                        <Input
                          id="lastName"
                          type="text"
                          placeholder="Last name"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className="h-11 bg-white/80 border-slate-200 focus:border-violet-500 focus:ring-violet-500/20 transition-all duration-200"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-slate-700 font-medium">VIT Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="yourname@vit.edu.in"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11 bg-white/80 border-slate-200 focus:border-violet-500 focus:ring-violet-500/20 transition-all duration-200"
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phoneNumber" className="text-slate-700 font-medium">Phone Number</Label>
                        <Input
                          id="phoneNumber"
                          type="tel"
                          placeholder="+91-9876543210"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          className="h-11 bg-white/80 border-slate-200 focus:border-violet-500 focus:ring-violet-500/20 transition-all duration-200"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dateOfBirth" className="text-slate-700 font-medium">Date of Birth</Label>
                        <Input
                          id="dateOfBirth"
                          type="date"
                          value={dateOfBirth}
                          onChange={(e) => setDateOfBirth(e.target.value)}
                          className="h-11 bg-white/80 border-slate-200 focus:border-violet-500 focus:ring-violet-500/20 transition-all duration-200"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="gender" className="text-slate-700 font-medium">Gender</Label>
                      <Select value={gender} onValueChange={(value) => setGender(value as 'Male' | 'Female' | 'Other')}>
                        <SelectTrigger className="h-11 bg-white/80 border-slate-200 focus:border-violet-500 focus:ring-violet-500/20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Male">Male</SelectItem>
                          <SelectItem value="Female">Female</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="address" className="text-slate-700 font-medium">Address (Optional)</Label>
                      <Input
                        id="address"
                        type="text"
                        placeholder="Your address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="h-11 bg-white/80 border-slate-200 focus:border-violet-500 focus:ring-violet-500/20 transition-all duration-200"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="signupPassword" className="text-slate-700 font-medium">Password</Label>
                      <div className="relative">
                        <Input
                          id="signupPassword"
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a password (min 6 chars)"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-11 bg-white/80 border-slate-200 focus:border-violet-500 focus:ring-violet-500/20 pr-12 transition-all duration-200"
                          required
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-slate-100"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-slate-500" />
                          ) : (
                            <Eye className="h-4 w-4 text-slate-500" />
                          )}
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-slate-700 font-medium">Confirm Password</Label>
                      <div className="relative">
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="h-11 bg-white/80 border-slate-200 focus:border-violet-500 focus:ring-violet-500/20 pr-12 transition-all duration-200"
                          required
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-slate-100"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="h-4 w-4 text-slate-500" />
                          ) : (
                            <Eye className="h-4 w-4 text-slate-500" />
                          )}
                        </Button>
                      </div>
                    </div>
                    
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-12 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02]"
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Creating Account...
                        </div>
                      ) : (
                        'Create Account'
                      )}
                    </Button>
                  </form>
                  
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-slate-200" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-white px-2 text-slate-500">Already have an account?</span>
                    </div>
                  </div>
                  
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsSignUp(false);
                      setIsLoading(false);
                    }}
                    className="w-full h-12 border-2 border-violet-200 hover:border-violet-400 hover:bg-violet-50 text-violet-700 font-semibold rounded-lg transition-all duration-200"
                  >
                    Back to Sign In
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

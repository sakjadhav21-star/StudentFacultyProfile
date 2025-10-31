import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { GraduationCap, Users, BookOpen, Activity, TrendingUp, Award, Calendar } from 'lucide-react';
import { students, faculty, courses, recentActivities } from '../data/mockData';

export function Dashboard() {
  const kpis = [
    {
      title: 'Total Students',
      value: students.length,
      icon: GraduationCap,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50',
      change: '+12%',
      description: 'vs last month'
    },
    {
      title: 'Total Faculty',
      value: faculty.length,
      icon: Users,
      gradient: 'from-emerald-500 to-teal-500',
      bgGradient: 'from-emerald-50 to-teal-50',
      change: '+5%',
      description: 'vs last month'
    },
    {
      title: 'Active Courses',
      value: courses.filter(c => c.status === 'Active').length,
      icon: BookOpen,
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-50 to-red-50',
      change: '+8%',
      description: 'vs last month'
    },
  ];

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) {
      return `${diffMins} minutes ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hours ago`;
    } else {
      return `${diffDays} days ago`;
    }
  };

  return (
    <div className="space-y-8 animate-slide-in">
      {/* Welcome section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 p-8 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_50%)]"></div>
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
              <Award className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, Administrator!</h1>
              <p className="text-white/90 text-lg">
                Here's what's happening with your Student & Faculty Management System today
              </p>
            </div>
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
            <Calendar className="h-4 w-4 text-white/80" />
            <span className="text-sm text-white/90 font-medium">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title} className={`relative overflow-hidden border-0 bg-gradient-to-br ${kpi.bgGradient} shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${kpi.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1 text-emerald-600 font-semibold text-sm">
                    <TrendingUp className="h-4 w-4" />
                    {kpi.change}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-slate-600">
                    {kpi.title}
                  </p>
                  <p className="text-3xl font-bold text-slate-900">{kpi.value}</p>
                  <p className="text-xs text-slate-500">{kpi.description}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Activities - Takes 2 columns */}
        <Card className="xl:col-span-2 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-violet-500 to-purple-500 rounded-lg">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg">Recent Activities</span>
            </CardTitle>
            <Badge variant="outline" className="bg-gradient-to-r from-violet-100 to-purple-100 text-violet-700 border-violet-200">
              Live Updates
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-lg border border-slate-200">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead className="font-semibold">Type</TableHead>
                    <TableHead className="font-semibold">Action</TableHead>
                    <TableHead className="font-semibold">Description</TableHead>
                    <TableHead className="font-semibold text-right">Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentActivities.map((activity) => (
                    <TableRow key={activity.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`capitalize font-medium ${
                            activity.type === 'student'
                              ? 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
                              : activity.type === 'faculty'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                              : 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100'
                          }`}
                        >
                          {activity.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={activity.action === 'created' ? 'default' : 'secondary'}
                          className={`capitalize font-medium ${
                            activity.action === 'created' 
                              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
                              : ''
                          }`}
                        >
                          {activity.action}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium text-slate-700">{activity.description}</TableCell>
                      <TableCell className="text-right text-slate-500 font-medium">
                        {formatTimestamp(activity.timestamp)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Stats Column */}
        <div className="space-y-6">
          {/* Student Status Distribution */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span>Student Status</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {['Active', 'Inactive', 'Graduated', 'Suspended'].map((status) => {
                  const count = students.filter(s => s.status === status).length;
                  const percentage = students.length > 0 ? (count / students.length) * 100 : 0;
                  const colors = {
                    Active: 'bg-emerald-500',
                    Inactive: 'bg-slate-400',
                    Graduated: 'bg-blue-500',
                    Suspended: 'bg-red-500'
                  };
                  return (
                    <div key={status} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${colors[status as keyof typeof colors]}`} />
                          <span className="text-sm font-medium text-slate-700">{status}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">{count}</span>
                          <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                            {percentage.toFixed(0)}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${colors[status as keyof typeof colors]} transition-all duration-500`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Faculty by Department */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <span>Faculty by Department</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {['Computer Science', 'Mathematics', 'Business Administration'].map((dept, index) => {
                  const count = faculty.filter(f => {
                    const deptMapping: Record<string, string> = {
                      'D001': 'Computer Science',
                      'D002': 'Mathematics',
                      'D003': 'Business Administration',
                    };
                    return deptMapping[f.department_id] === dept;
                  }).length;
                  const colors = ['from-violet-500 to-purple-500', 'from-blue-500 to-cyan-500', 'from-pink-500 to-rose-500'];
                  return (
                    <div key={dept} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${colors[index]} flex items-center justify-center`}>
                          <span className="text-white font-bold text-sm">{count}</span>
                        </div>
                        <span className="text-sm font-medium text-slate-700">{dept}</span>
                      </div>
                      <Badge variant="outline" className="bg-white font-medium">
                        {count} faculty
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
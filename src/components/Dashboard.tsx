import { useState, useEffect } from 'react';
import {
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Activity,
  FileText,
  FlaskConical,
  Scan,
  Pill
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import type { Hospital, DashboardStats } from '@/types';
import { 
  dashboardStats as mockDashboardStats,
  monthlyRevenueData,
  appointmentTypeData,
  patientAgeData,
  getPatientsByHospital,
  getAppointmentsByHospital,
  getInvoicesByHospital,
  getPrescriptionsByHospital,
  getLabTestsByHospital,
  getRadiologyScansByHospital
} from '@/data/mockData';

interface DashboardProps {
  hospital: Hospital;
}

export function Dashboard({ hospital }: DashboardProps) {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data
    setLoading(true);
    
    // Calculate real stats based on hospital data
    const patients = getPatientsByHospital(hospital.id);
    const appointments = getAppointmentsByHospital(hospital.id);
    const invoices = getInvoicesByHospital(hospital.id);
    const prescriptions = getPrescriptionsByHospital(hospital.id);
    const labTests = getLabTestsByHospital(hospital.id);
    const radiologyScans = getRadiologyScansByHospital(hospital.id);

    const calculatedStats: DashboardStats = {
      totalPatients: patients.length,
      newPatientsThisMonth: patients.filter(p => {
        const registered = new Date(p.registeredDate);
        const now = new Date();
        return registered.getMonth() === now.getMonth() && registered.getFullYear() === now.getFullYear();
      }).length,
      totalAppointments: appointments.length,
      appointmentsToday: appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length,
      totalRevenue: invoices.reduce((sum, inv) => sum + (inv.amountPaid || 0), 0),
      pendingInvoices: invoices.filter(inv => inv.status === 'Pending' || inv.status === 'Overdue').length,
      lowStockItems: 0, // Would come from inventory
      criticalStockItems: 0,
      pendingPrescriptions: prescriptions.filter(rx => rx.status === 'Pending').length,
      pendingLabTests: labTests.filter(lt => lt.status === 'Ordered' || lt.status === 'Sample Collected' || lt.status === 'In Progress').length,
      pendingRadiologyScans: radiologyScans.filter(rs => rs.status === 'Ordered' || rs.status === 'Scheduled').length
    };

    setStats(calculatedStats);
    setLoading(false);
  }, [hospital.id]);

  const getStatValue = (key: keyof DashboardStats): number => {
    if (!stats) return 0;
    const value = stats[key];
    return typeof value === 'number' ? value : 0;
  };

  const statCards = [
    {
      title: 'Total Patients',
      value: getStatValue('totalPatients'),
      icon: Users,
      trend: '+12%',
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50'
    },
    {
      title: 'Appointments Today',
      value: getStatValue('appointmentsToday'),
      icon: Calendar,
      trend: '+5%',
      color: 'bg-green-500',
      lightColor: 'bg-green-50'
    },
    {
      title: 'Total Revenue',
      value: `$${getStatValue('totalRevenue').toLocaleString()}`,
      icon: DollarSign,
      trend: '+18%',
      color: 'bg-amber-500',
      lightColor: 'bg-amber-50'
    },
    {
      title: 'Pending Invoices',
      value: getStatValue('pendingInvoices'),
      icon: FileText,
      trend: '-3%',
      trendDown: true,
      color: 'bg-red-500',
      lightColor: 'bg-red-50'
    },
    {
      title: 'Pending Prescriptions',
      value: getStatValue('pendingPrescriptions'),
      icon: Pill,
      trend: '+2%',
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50'
    },
    {
      title: 'Pending Lab Tests',
      value: getStatValue('pendingLabTests'),
      icon: FlaskConical,
      trend: '+8%',
      color: 'bg-cyan-500',
      lightColor: 'bg-cyan-50'
    },
    {
      title: 'Pending Radiology',
      value: getStatValue('pendingRadiologyScans'),
      icon: Scan,
      trend: '+4%',
      color: 'bg-indigo-500',
      lightColor: 'bg-indigo-50'
    },
    {
      title: 'Critical Stock',
      value: getStatValue('criticalStockItems'),
      icon: AlertTriangle,
      trend: '0',
      trendDown: true,
      color: 'bg-rose-500',
      lightColor: 'bg-rose-50'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className={`absolute top-0 right-0 p-3 rounded-bl-3xl ${stat.lightColor}`}>
                  <Icon className={`h-5 w-5 ${stat.color.replace('bg-', 'text-')}`} />
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                    <Badge 
                      variant={stat.trendDown ? "destructive" : "default"}
                      className={`text-xs ${stat.trendDown ? '' : 'bg-green-100 text-green-800 hover:bg-green-100'}`}
                    >
                      {stat.trend}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Revenue Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyRevenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#0d9488" 
                    strokeWidth={2}
                    dot={{ fill: '#0d9488' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Appointment Types */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Appointment Types
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={appointmentTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {appointmentTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-4 justify-center mt-4">
              {appointmentTypeData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-muted-foreground">
                    {item.name} ({item.value})
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Patient Age Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Patient Age Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={patientAgeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#0d9488" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
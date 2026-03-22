import { useState } from 'react';
import {
  Search,
  Plus,
  FlaskConical,
  AlertCircle,
  CheckCircle2,
  Clock,
  X,
  MoreHorizontal,
  FileText,
  Printer,
  Microscope,
  Beaker
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { LabTest, Hospital } from '@/types';

interface LaboratoryProps {
  labTests: LabTest[];
  hospital: Hospital;
}

export function Laboratory({ labTests, hospital }: LaboratoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTest, setSelectedTest] = useState<LabTest | null>(null);
  const [activeTab, setActiveTab] = useState('all');

  const filteredTests = labTests.filter(test => {
    const matchesSearch = 
      test.testName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      test.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      test.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      test.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'pending') return matchesSearch && (test.status === 'Ordered' || test.status === 'Sample Collected' || test.status === 'In Progress');
    if (activeTab === 'completed') return matchesSearch && test.status === 'Completed';
    if (activeTab === 'urgent') return matchesSearch && test.priority === 'Emergency';
    return matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline'; label: string }> = {
      'Ordered': { variant: 'secondary', label: 'Ordered' },
      'Sample Collected': { variant: 'outline', label: 'Sample Collected' },
      'In Progress': { variant: 'default', label: 'In Progress' },
      'Completed': { variant: 'default', label: 'Completed' },
      'Cancelled': { variant: 'destructive', label: 'Cancelled' }
    };
    const config = variants[status] || { variant: 'default', label: status };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const variants: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline'; className?: string }> = {
      'Routine': { variant: 'outline' },
      'Urgent': { variant: 'secondary', className: 'bg-orange-100 text-orange-800 hover:bg-orange-100' },
      'Emergency': { variant: 'destructive' }
    };
    const config = variants[priority] || { variant: 'default' };
    return <Badge variant={config.variant} className={config.className}>{priority}</Badge>;
  };

  const getResultStatusBadge = (status: string) => {
    const variants: Record<string, { className: string; icon: React.ReactNode }> = {
      'Normal': { className: 'bg-green-100 text-green-800', icon: <CheckCircle2 className="h-3 w-3" /> },
      'Abnormal': { className: 'bg-yellow-100 text-yellow-800', icon: <AlertCircle className="h-3 w-3" /> },
      'Critical': { className: 'bg-red-100 text-red-800', icon: <AlertCircle className="h-3 w-3" /> }
    };
    const config = variants[status] || variants['Normal'];
    return (
      <Badge className={config.className}>
        <span className="flex items-center gap-1">
          {config.icon}
          {status}
        </span>
      </Badge>
    );
  };

  const stats = {
    totalTests: labTests.length,
    pending: labTests.filter(t => t.status === 'Ordered' || t.status === 'Sample Collected' || t.status === 'In Progress').length,
    completed: labTests.filter(t => t.status === 'Completed').length,
    urgent: labTests.filter(t => t.priority === 'Emergency').length
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tests</CardTitle>
            <FlaskConical className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTests}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Results</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.pending}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Urgent/Emergency</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.urgent}</div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search lab tests..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Order New Test
        </Button>
      </div>

      {/* Tabs and Table */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All Tests</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="urgent">Urgent</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Microscope className="h-5 w-5" />
                Laboratory Tests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Test ID</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Test Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date Ordered</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTests.map((test) => (
                    <TableRow key={test.id}>
                      <TableCell className="font-medium">{test.id}</TableCell>
                      <TableCell>{test.patientName}</TableCell>
                      <TableCell>{test.testName}</TableCell>
                      <TableCell>{test.category}</TableCell>
                      <TableCell>{getPriorityBadge(test.priority)}</TableCell>
                      <TableCell>{getStatusBadge(test.status)}</TableCell>
                      <TableCell>{new Date(test.dateOrdered).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedTest(test)}>
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>Enter Results</DropdownMenuItem>
                            <DropdownMenuItem>Print Requisition</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Test Detail Dialog */}
      <Dialog open={!!selectedTest} onOpenChange={() => setSelectedTest(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Beaker className="h-5 w-5" />
              Lab Test Details - {selectedTest?.id}
            </DialogTitle>
          </DialogHeader>
          {selectedTest && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Patient</label>
                  <p className="font-medium">{selectedTest.patientName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Ordering Doctor</label>
                  <p>{selectedTest.doctorName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Test Name</label>
                  <p className="font-medium">{selectedTest.testName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Category</label>
                  <p>{selectedTest.category}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Priority</label>
                  <p>{getPriorityBadge(selectedTest.priority)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Status</label>
                  <p>{getStatusBadge(selectedTest.status)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Date Ordered</label>
                  <p>{new Date(selectedTest.dateOrdered).toLocaleString()}</p>
                </div>
                {selectedTest.dateCompleted && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Date Completed</label>
                    <p>{new Date(selectedTest.dateCompleted).toLocaleString()}</p>
                  </div>
                )}
              </div>
              
              {selectedTest.notes && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Notes</label>
                  <p className="text-sm bg-muted p-3 rounded-md">{selectedTest.notes}</p>
                </div>
              )}
              
              {selectedTest.results && selectedTest.results.length > 0 && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Test Results</label>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Parameter</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Unit</TableHead>
                        <TableHead>Reference Range</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedTest.results.map((result, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{result.parameter}</TableCell>
                          <TableCell>{result.value}</TableCell>
                          <TableCell>{result.unit}</TableCell>
                          <TableCell>{result.referenceRange}</TableCell>
                          <TableCell>{getResultStatusBadge(result.status)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
              
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setSelectedTest(null)}>
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
                <Button variant="outline">
                  <Printer className="h-4 w-4 mr-2" />
                  Print Report
                </Button>
                {selectedTest.status !== 'Completed' && (
                  <Button>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Enter Results
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
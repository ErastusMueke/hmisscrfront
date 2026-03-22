import { useState } from 'react';
import {
  Search,
  Plus,
  Scan,
  AlertCircle,
  CheckCircle2,
  Clock,
  X,
  MoreHorizontal,
  FileText,
  Printer,
  ScanLine,
  Camera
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
import { ScrollArea } from '@/components/ui/scroll-area';
import type { RadiologyScan, Hospital } from '@/types';

interface RadiologyProps {
  radiologyScans: RadiologyScan[];
  hospital: Hospital;
}

export function Radiology({ radiologyScans, hospital }: RadiologyProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedScan, setSelectedScan] = useState<RadiologyScan | null>(null);
  const [activeTab, setActiveTab] = useState('all');

  const filteredScans = radiologyScans.filter(scan => {
    const matchesSearch = 
      scan.scanType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scan.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scan.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scan.bodyPart.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scan.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'scheduled') return matchesSearch && (scan.status === 'Ordered' || scan.status === 'Scheduled');
    if (activeTab === 'completed') return matchesSearch && (scan.status === 'Completed' || scan.status === 'Reported');
    if (activeTab === 'urgent') return matchesSearch && scan.priority === 'Emergency';
    return matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline'; label: string }> = {
      'Ordered': { variant: 'secondary', label: 'Ordered' },
      'Scheduled': { variant: 'outline', label: 'Scheduled' },
      'In Progress': { variant: 'default', label: 'In Progress' },
      'Completed': { variant: 'default', label: 'Completed' },
      'Reported': { variant: 'default', label: 'Reported' },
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

  const getScanIcon = (scanType: string) => {
    switch (scanType) {
      case 'X-Ray':
        return <ScanLine className="h-4 w-4" />;
      case 'CT Scan':
      case 'MRI':
        return <Scan className="h-4 w-4" />;
      case 'Ultrasound':
        return <Camera className="h-4 w-4" />;
      default:
        return <Scan className="h-4 w-4" />;
    }
  };

  const stats = {
    totalScans: radiologyScans.length,
    scheduled: radiologyScans.filter(s => s.status === 'Ordered' || s.status === 'Scheduled').length,
    completed: radiologyScans.filter(s => s.status === 'Completed' || s.status === 'Reported').length,
    urgent: radiologyScans.filter(s => s.priority === 'Emergency').length
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Scans</CardTitle>
            <Scan className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalScans}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.scheduled}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed/Reported</CardTitle>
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
            placeholder="Search radiology scans..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Order New Scan
        </Button>
      </div>

      {/* Tabs and Table */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All Scans</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="urgent">Urgent</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ScanLine className="h-5 w-5" />
                Radiology Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Scan Type</TableHead>
                    <TableHead>Body Part</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredScans.map((scan) => (
                    <TableRow key={scan.id}>
                      <TableCell className="font-medium">{scan.id}</TableCell>
                      <TableCell>{scan.patientName}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getScanIcon(scan.scanType)}
                          {scan.scanType}
                        </div>
                      </TableCell>
                      <TableCell>{scan.bodyPart}</TableCell>
                      <TableCell>{getPriorityBadge(scan.priority)}</TableCell>
                      <TableCell>{getStatusBadge(scan.status)}</TableCell>
                      <TableCell>
                        {scan.dateScheduled 
                          ? new Date(scan.dateScheduled).toLocaleDateString()
                          : new Date(scan.dateOrdered).toLocaleDateString()
                        }
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedScan(scan)}>
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>Upload Images</DropdownMenuItem>
                            <DropdownMenuItem>Add Report</DropdownMenuItem>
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

      {/* Scan Detail Dialog */}
      <Dialog open={!!selectedScan} onOpenChange={() => setSelectedScan(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedScan && getScanIcon(selectedScan.scanType)}
              Radiology Order - {selectedScan?.id}
            </DialogTitle>
          </DialogHeader>
          {selectedScan && (
            <ScrollArea className="max-h-[70vh]">
              <div className="space-y-6 pr-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Patient</label>
                    <p className="font-medium">{selectedScan.patientName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Ordering Doctor</label>
                    <p>{selectedScan.doctorName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Scan Type</label>
                    <p className="font-medium flex items-center gap-2">
                      {getScanIcon(selectedScan.scanType)}
                      {selectedScan.scanType}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Body Part</label>
                    <p>{selectedScan.bodyPart}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Priority</label>
                    <p>{getPriorityBadge(selectedScan.priority)}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Status</label>
                    <p>{getStatusBadge(selectedScan.status)}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Date Ordered</label>
                    <p>{new Date(selectedScan.dateOrdered).toLocaleString()}</p>
                  </div>
                  {selectedScan.dateScheduled && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Date Scheduled</label>
                      <p>{new Date(selectedScan.dateScheduled).toLocaleString()}</p>
                    </div>
                  )}
                  {selectedScan.dateCompleted && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Date Completed</label>
                      <p>{new Date(selectedScan.dateCompleted).toLocaleString()}</p>
                    </div>
                  )}
                </div>
                
                {selectedScan.radiologist && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Reporting Radiologist</label>
                    <p className="font-medium">{selectedScan.radiologist}</p>
                  </div>
                )}
                
                {selectedScan.findings && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Findings</label>
                    <p className="text-sm bg-muted p-3 rounded-md whitespace-pre-wrap">{selectedScan.findings}</p>
                  </div>
                )}
                
                {selectedScan.impression && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Impression</label>
                    <p className="text-sm bg-muted p-3 rounded-md whitespace-pre-wrap font-medium">{selectedScan.impression}</p>
                  </div>
                )}
                
                {selectedScan.notes && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Notes</label>
                    <p className="text-sm bg-muted p-3 rounded-md">{selectedScan.notes}</p>
                  </div>
                )}
                
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setSelectedScan(null)}>
                    <X className="h-4 w-4 mr-2" />
                    Close
                  </Button>
                  <Button variant="outline">
                    <Printer className="h-4 w-4 mr-2" />
                    Print Report
                  </Button>
                  {selectedScan.status !== 'Reported' && (
                    <Button>
                      <FileText className="h-4 w-4 mr-2" />
                      Add Report
                    </Button>
                  )}
                </div>
              </div>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
import { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Package,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  MoreHorizontal,
  Edit2,
  Trash2,
  ShoppingCart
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
import type { InventoryItem, Hospital } from '@/types';

interface InventoryProps {
  inventory: InventoryItem[];
  hospital: Hospital;
}

export function Inventory({ inventory = [], hospital }: InventoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  // Ensure inventory is always an array
  const safeInventory = Array.isArray(inventory) ? inventory : [];

  // Filter items based on search and tab
  const filteredItems = useMemo(() => {
    let items = safeInventory;

    // Filter by tab
    if (activeTab !== 'all') {
      const statusMap: Record<string, string> = {
        'in-stock': 'In Stock',
        'low-stock': 'Low Stock',
        'out-of-stock': 'Out of Stock'
      };
      items = items.filter(item => item.status === statusMap[activeTab]);
    }

    // Filter by search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      items = items.filter(item =>
        item.name?.toLowerCase().includes(term) ||
        item.category?.toLowerCase().includes(term) ||
        item.supplier?.toLowerCase().includes(term)
      );
    }

    return items;
  }, [safeInventory, activeTab, searchTerm]);

  // Calculate stats safely
  const stats = useMemo(() => {
    const items = safeInventory;
    const totalValue = items.reduce((sum, item) => sum + (item.unitCost * item.quantity), 0);
    const lowStockCount = items.filter(item => item.status === 'Low Stock').length;
    const outOfStockCount = items.filter(item => item.status === 'Out of Stock').length;

    return {
      totalItems: items.length,
      totalValue,
      lowStockCount,
      outOfStockCount
    };
  }, [safeInventory]);

  // Calculate tab counts
  const itemCounts = useMemo(() => {
    const items = safeInventory;
    return {
      all: items.length,
      'in-stock': items.filter(i => i.status === 'In Stock').length,
      'low-stock': items.filter(i => i.status === 'Low Stock').length,
      'out-of-stock': items.filter(i => i.status === 'Out of Stock').length
    };
  }, [safeInventory]);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline'; className?: string }> = {
      'In Stock': { variant: 'default', className: 'bg-green-100 text-green-800 hover:bg-green-100' },
      'Low Stock': { variant: 'secondary', className: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100' },
      'Out of Stock': { variant: 'destructive' },
      'Expired': { variant: 'destructive', className: 'bg-red-100 text-red-800 hover:bg-red-100' }
    };
    const config = variants[status] || { variant: 'default' };
    return <Badge variant={config.variant} className={config.className}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{hospital.name.split(' ').slice(0, 2).join(' ')}</h2>
          <p className="text-muted-foreground">Manage medical supplies and equipment</p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Inventory Item
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalItems}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalValue.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.lowStockCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.outOfStockCount}</div>
          </CardContent>
        </Card>
      </div>

      {/* Inventory List */}
      <Card>
        <CardHeader>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">All ({itemCounts.all})</TabsTrigger>
              <TabsTrigger value="in-stock">In Stock ({itemCounts['in-stock']})</TabsTrigger>
              <TabsTrigger value="low-stock">Low ({itemCounts['low-stock']})</TabsTrigger>
              <TabsTrigger value="out-of-stock">Out ({itemCounts['out-of-stock']})</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search inventory..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Stock Level</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            item.status === 'In Stock' ? 'bg-green-500' :
                            item.status === 'Low Stock' ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.min((item.quantity / item.maxStock) * 100, 100)}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {item.quantity}/{item.maxStock}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {item.quantity} {item.unit}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{item.supplier}</p>
                      <p className="text-xs text-muted-foreground">{item.supplierContact}</p>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedItem(item)}>
                          <Edit2 className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Plus className="h-4 w-4 mr-2" />
                          Restock
                        </DropdownMenuItem>
                        {(item.status === 'Low Stock' || item.status === 'Out of Stock') && (
                          <DropdownMenuItem>
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Order Now
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredItems.length === 0 && (
            <div className="text-center py-8">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium">No items found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Item Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Inventory Item</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Item Name</label>
              <Input placeholder="Enter item name" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <Input placeholder="Enter category" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Quantity</label>
              <Input type="number" placeholder="0" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Unit</label>
              <Input placeholder="pieces, boxes, etc." />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Min Stock Level</label>
              <Input type="number" placeholder="0" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Max Stock Level</label>
              <Input type="number" placeholder="0" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Unit Cost ($)</label>
              <Input type="number" placeholder="0.00" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Selling Price ($)</label>
              <Input type="number" placeholder="0.00" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Supplier</label>
              <Input placeholder="Supplier name" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Supplier Contact</label>
              <Input placeholder="Phone or email" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Expiry Date</label>
              <Input type="date" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Input placeholder="Item description" />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsAddDialogOpen(false)}>
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Add Item
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
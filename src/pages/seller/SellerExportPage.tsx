import React, { useState } from 'react';
import { ArrowLeft, Download, Filter, Calendar, FileText, Table } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { mockOrders, mockSubscriptions } from '@/lib/mock-data';
import { toast } from '@/hooks/use-toast';

const SellerExportPage: React.FC = () => {
  const navigate = useNavigate();
  const [exportType, setExportType] = useState('orders');
  const [dateRange, setDateRange] = useState('month');
  const [format, setFormat] = useState('csv');

  const handleExport = () => {
    toast({
      title: 'Export Started',
      description: `Your ${exportType} data is being prepared for download.`,
    });
  };

  const exportOptions = [
    { id: 'orders', label: 'Orders', icon: FileText, count: mockOrders.length },
    { id: 'subscriptions', label: 'Subscriptions', icon: Calendar, count: mockSubscriptions.length },
    { id: 'revenue', label: 'Revenue Report', icon: Table, count: null },
    { id: 'inventory', label: 'Inventory', icon: FileText, count: null },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl">Export Data</h1>
          <p className="text-muted-foreground">Download reports and data</p>
        </div>
      </div>

      {/* Export Type Selection */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-3">What to Export</h3>
        <div className="grid grid-cols-2 gap-3">
          {exportOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setExportType(option.id)}
              className={`p-4 rounded-xl border text-left transition-all ${
                exportType === option.id
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <option.icon className={`w-6 h-6 mb-2 ${exportType === option.id ? 'text-primary' : 'text-muted-foreground'}`} />
              <p className="font-medium">{option.label}</p>
              {option.count !== null && (
                <p className="text-sm text-muted-foreground">{option.count} records</p>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Date Range */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-3">Date Range</h3>
        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">Last 7 Days</SelectItem>
            <SelectItem value="month">Last 30 Days</SelectItem>
            <SelectItem value="quarter">Last 3 Months</SelectItem>
            <SelectItem value="year">Last Year</SelectItem>
            <SelectItem value="all">All Time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Format Selection */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-3">Export Format</h3>
        <div className="flex gap-3">
          {['csv', 'excel', 'pdf'].map((f) => (
            <Button
              key={f}
              variant={format === f ? 'default' : 'outline'}
              onClick={() => setFormat(f)}
              className="flex-1"
            >
              {f.toUpperCase()}
            </Button>
          ))}
        </div>
      </div>

      {/* Preview */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="font-semibold mb-3">Export Summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Data Type</span>
            <span className="font-medium capitalize">{exportType}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Date Range</span>
            <span className="font-medium capitalize">{dateRange.replace('-', ' ')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Format</span>
            <span className="font-medium uppercase">{format}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Estimated Size</span>
            <span className="font-medium">~250 KB</span>
          </div>
        </div>
      </div>

      {/* Export Button */}
      <Button className="w-full" size="lg" onClick={handleExport}>
        <Download className="w-5 h-5 mr-2" />
        Download {format.toUpperCase()}
      </Button>
    </div>
  );
};

export default SellerExportPage;

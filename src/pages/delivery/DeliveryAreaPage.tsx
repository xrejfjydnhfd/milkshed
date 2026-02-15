import React, { useState } from 'react';
import { ArrowLeft, MapPin, Check, AlertCircle, Navigation } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';

interface Area {
  id: string;
  name: string;
  pincodes: string[];
  isActive: boolean;
  ordersToday: number;
}

const DeliveryAreaPage: React.FC = () => {
  const navigate = useNavigate();
  const [requestedArea, setRequestedArea] = useState('');
  const [showRequestDialog, setShowRequestDialog] = useState(false);

  const assignedAreas: Area[] = [
    { id: '1', name: 'Sector 14-15, Gurugram', pincodes: ['122001', '122002'], isActive: true, ordersToday: 12 },
    { id: '2', name: 'DLF Phase 1-2', pincodes: ['122003', '122004'], isActive: true, ordersToday: 8 },
  ];

  const availableAreas = [
    { id: '3', name: 'Golf Course Road', pincodes: ['122009'] },
    { id: '4', name: 'Sushant Lok', pincodes: ['122010', '122011'] },
    { id: '5', name: 'MG Road', pincodes: ['122012'] },
    { id: '6', name: 'Cyber City', pincodes: ['122015'] },
  ];

  const handleRequestArea = () => {
    if (!requestedArea) {
      toast({ title: 'Select Area', description: 'Please select an area to request', variant: 'destructive' });
      return;
    }
    toast({ title: 'Request Submitted', description: 'Admin will review your request and notify you' });
    setShowRequestDialog(false);
    setRequestedArea('');
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-xl">My Delivery Areas</h1>
      </div>

      {/* Current Location */}
      <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Navigation className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Current Location</p>
              <p className="font-semibold">Sector 15, Gurugram</p>
            </div>
            <Badge className="bg-green-500">Active</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Assigned Areas */}
      <div>
        <h2 className="font-semibold mb-3 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-orange-500" />
          Assigned Areas
        </h2>
        <div className="space-y-3">
          {assignedAreas.map(area => (
            <Card key={area.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{area.name}</p>
                      {area.isActive && (
                        <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                          <Check className="w-3 h-3 mr-1" /> Active
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Pincodes: {area.pincodes.join(', ')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-orange-500">{area.ordersToday}</p>
                    <p className="text-xs text-muted-foreground">Orders Today</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Request New Area */}
      <Dialog open={showRequestDialog} onOpenChange={setShowRequestDialog}>
        <DialogTrigger asChild>
          <Button className="w-full bg-orange-500 hover:bg-orange-600">
            <MapPin className="w-4 h-4 mr-2" />
            Request New Area
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request New Delivery Area</DialogTitle>
            <DialogDescription>
              Select an area you want to add to your delivery zone. Admin approval required.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Select value={requestedArea} onValueChange={setRequestedArea}>
              <SelectTrigger>
                <SelectValue placeholder="Select area" />
              </SelectTrigger>
              <SelectContent>
                {availableAreas.map(area => (
                  <SelectItem key={area.id} value={area.id}>
                    {area.name} ({area.pincodes.join(', ')})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={handleRequestArea} className="w-full bg-orange-500 hover:bg-orange-600">
              Submit Request
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Note */}
      <Card className="bg-amber-50 border-amber-200">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-amber-800">Geo-Fencing Active</p>
              <p className="text-xs text-amber-700 mt-1">
                You can only receive and complete deliveries within your assigned areas. Orders outside these zones will not be assigned to you.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DeliveryAreaPage;

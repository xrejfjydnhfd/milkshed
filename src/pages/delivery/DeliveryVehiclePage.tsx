import React, { useState } from 'react';
import { ArrowLeft, Truck, Edit2, Save, FileText, Calendar, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';

const DeliveryVehiclePage: React.FC = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [vehicleData, setVehicleData] = useState({
    type: 'bike',
    number: 'BR12AB1234',
    make: 'Honda',
    model: 'Activa 6G',
    year: '2022',
    color: 'Black',
    rcNumber: 'BR12AB1234',
    rcExpiry: '2027-06-15',
    insuranceNumber: 'INS123456789',
    insuranceExpiry: '2025-03-20',
    pucNumber: 'PUC987654321',
    pucExpiry: '2025-01-15',
  });

  const handleSave = () => {
    toast({ title: 'Vehicle Details Updated', description: 'Your changes have been saved' });
    setIsEditing(false);
  };

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case 'bike': return '🏍️';
      case 'scooter': return '🛵';
      case 'cycle': return '🚲';
      case 'van': return '🚐';
      default: return '🏍️';
    }
  };

  const isExpiringSoon = (date: string) => {
    const expiryDate = new Date(date);
    const today = new Date();
    const diffDays = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays <= 30 && diffDays > 0;
  };

  const isExpired = (date: string) => {
    return new Date(date) < new Date();
  };

  const getExpiryBadge = (date: string) => {
    if (isExpired(date)) {
      return <Badge variant="destructive">Expired</Badge>;
    }
    if (isExpiringSoon(date)) {
      return <Badge className="bg-orange-500">Expiring Soon</Badge>;
    }
    return <Badge className="bg-green-500">Valid</Badge>;
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-display font-bold text-xl">Vehicle Details</h1>
        </div>
        <Button
          variant={isEditing ? 'default' : 'outline'}
          size="sm"
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
        >
          {isEditing ? (
            <>
              <Save className="w-4 h-4 mr-1" />
              Save
            </>
          ) : (
            <>
              <Edit2 className="w-4 h-4 mr-1" />
              Edit
            </>
          )}
        </Button>
      </div>

      {/* Vehicle Info Card */}
      <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Your Vehicle</p>
              <p className="text-2xl font-bold">{vehicleData.number}</p>
              <p className="text-sm text-white/80 mt-1">
                {vehicleData.make} {vehicleData.model} ({vehicleData.year})
              </p>
            </div>
            <div className="text-6xl">{getVehicleIcon(vehicleData.type)}</div>
          </div>
        </CardContent>
      </Card>

      {/* Vehicle Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Truck className="w-4 h-4" />
            Vehicle Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-muted-foreground">Vehicle Type</Label>
              {isEditing ? (
                <select
                  className="w-full h-10 px-3 mt-1 rounded-md border border-input bg-background"
                  value={vehicleData.type}
                  onChange={(e) => setVehicleData({ ...vehicleData, type: e.target.value })}
                >
                  <option value="bike">Bike</option>
                  <option value="scooter">Scooter</option>
                  <option value="cycle">Bicycle</option>
                  <option value="van">Van</option>
                </select>
              ) : (
                <p className="font-medium capitalize">{vehicleData.type}</p>
              )}
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Vehicle Number</Label>
              {isEditing ? (
                <Input
                  value={vehicleData.number}
                  onChange={(e) => setVehicleData({ ...vehicleData, number: e.target.value.toUpperCase() })}
                  className="mt-1"
                />
              ) : (
                <p className="font-medium">{vehicleData.number}</p>
              )}
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Make</Label>
              {isEditing ? (
                <Input
                  value={vehicleData.make}
                  onChange={(e) => setVehicleData({ ...vehicleData, make: e.target.value })}
                  className="mt-1"
                />
              ) : (
                <p className="font-medium">{vehicleData.make}</p>
              )}
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Model</Label>
              {isEditing ? (
                <Input
                  value={vehicleData.model}
                  onChange={(e) => setVehicleData({ ...vehicleData, model: e.target.value })}
                  className="mt-1"
                />
              ) : (
                <p className="font-medium">{vehicleData.model}</p>
              )}
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Year</Label>
              {isEditing ? (
                <Input
                  value={vehicleData.year}
                  onChange={(e) => setVehicleData({ ...vehicleData, year: e.target.value })}
                  className="mt-1"
                />
              ) : (
                <p className="font-medium">{vehicleData.year}</p>
              )}
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Color</Label>
              {isEditing ? (
                <Input
                  value={vehicleData.color}
                  onChange={(e) => setVehicleData({ ...vehicleData, color: e.target.value })}
                  className="mt-1"
                />
              ) : (
                <p className="font-medium">{vehicleData.color}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Documents */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Vehicle Documents
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* RC */}
          <div className="flex items-center justify-between py-3 border-b">
            <div>
              <p className="font-medium">Registration Certificate (RC)</p>
              <p className="text-sm text-muted-foreground">{vehicleData.rcNumber}</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <Calendar className="w-3 h-3" />
                Expires: {vehicleData.rcExpiry}
              </p>
            </div>
            {getExpiryBadge(vehicleData.rcExpiry)}
          </div>

          {/* Insurance */}
          <div className="flex items-center justify-between py-3 border-b">
            <div>
              <p className="font-medium">Insurance</p>
              <p className="text-sm text-muted-foreground">{vehicleData.insuranceNumber}</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <Calendar className="w-3 h-3" />
                Expires: {vehicleData.insuranceExpiry}
              </p>
            </div>
            {getExpiryBadge(vehicleData.insuranceExpiry)}
          </div>

          {/* PUC */}
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium">Pollution Certificate (PUC)</p>
              <p className="text-sm text-muted-foreground">{vehicleData.pucNumber}</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <Calendar className="w-3 h-3" />
                Expires: {vehicleData.pucExpiry}
              </p>
            </div>
            {getExpiryBadge(vehicleData.pucExpiry)}
          </div>
        </CardContent>
      </Card>

      {/* Warning */}
      <Card className="bg-amber-50 border-amber-200">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <Shield className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-amber-800">Keep Documents Updated</p>
              <p className="text-xs text-amber-700 mt-1">
                Expired documents may affect your ability to receive orders. Please renew before expiry.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DeliveryVehiclePage;

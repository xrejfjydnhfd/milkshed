import React, { useState } from 'react';
import { ArrowLeft, Store, User, Phone, Mail, MapPin, FileText, Upload, Save } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const AdminAddSellerPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    dairyName: '',
    ownerName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    gstNumber: '',
    fssaiNumber: '',
    bankAccount: '',
    ifscCode: '',
    commission: '10',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.dairyName || !form.ownerName || !form.phone) {
      toast({ title: 'Error', description: 'Please fill required fields', variant: 'destructive' });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: 'Success', description: 'Seller added successfully' });
      navigate('/admin/sellers');
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-4">
        <Link to="/admin/sellers">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="font-display text-2xl font-bold">Add Seller</h1>
          <p className="text-muted-foreground">Register a new dairy seller</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Dairy Info */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Store className="w-5 h-5" />
            Dairy Information
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Dairy Name *</Label>
              <Input
                value={form.dairyName}
                onChange={(e) => setForm({ ...form, dairyName: e.target.value })}
                placeholder="Enter dairy name"
              />
            </div>
            <div className="space-y-2">
              <Label>Owner Name *</Label>
              <Input
                value={form.ownerName}
                onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                placeholder="Enter owner name"
              />
            </div>
            <div className="space-y-2">
              <Label>Phone Number *</Label>
              <Input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Enter phone number"
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Enter email"
              />
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Address
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Full Address</Label>
              <Textarea
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Enter full address"
                rows={2}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>City</Label>
                <Input
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Enter city"
                />
              </div>
              <div className="space-y-2">
                <Label>Pincode</Label>
                <Input
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  placeholder="Enter pincode"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Business Details */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Business Details
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>GST Number</Label>
              <Input
                value={form.gstNumber}
                onChange={(e) => setForm({ ...form, gstNumber: e.target.value })}
                placeholder="Enter GST number"
              />
            </div>
            <div className="space-y-2">
              <Label>FSSAI License Number</Label>
              <Input
                value={form.fssaiNumber}
                onChange={(e) => setForm({ ...form, fssaiNumber: e.target.value })}
                placeholder="Enter FSSAI number"
              />
            </div>
            <div className="space-y-2">
              <Label>Commission Rate (%)</Label>
              <Select value={form.commission} onValueChange={(v) => setForm({ ...form, commission: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5%</SelectItem>
                  <SelectItem value="10">10%</SelectItem>
                  <SelectItem value="15">15%</SelectItem>
                  <SelectItem value="20">20%</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Bank Details */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <h2 className="font-semibold mb-4">Bank Details</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Bank Account Number</Label>
              <Input
                value={form.bankAccount}
                onChange={(e) => setForm({ ...form, bankAccount: e.target.value })}
                placeholder="Enter account number"
              />
            </div>
            <div className="space-y-2">
              <Label>IFSC Code</Label>
              <Input
                value={form.ifscCode}
                onChange={(e) => setForm({ ...form, ifscCode: e.target.value })}
                placeholder="Enter IFSC code"
              />
            </div>
          </div>
        </div>

        {/* Documents */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Documents
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
              <Upload className="w-6 h-6 mx-auto text-muted-foreground mb-2" />
              <p className="text-xs text-muted-foreground">GST Certificate</p>
              <Button variant="outline" size="sm" className="mt-2">Upload</Button>
            </div>
            <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
              <Upload className="w-6 h-6 mx-auto text-muted-foreground mb-2" />
              <p className="text-xs text-muted-foreground">FSSAI License</p>
              <Button variant="outline" size="sm" className="mt-2">Upload</Button>
            </div>
            <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
              <Upload className="w-6 h-6 mx-auto text-muted-foreground mb-2" />
              <p className="text-xs text-muted-foreground">PAN Card</p>
              <Button variant="outline" size="sm" className="mt-2">Upload</Button>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-end">
          <Button type="button" variant="outline" onClick={() => navigate('/admin/sellers')}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? 'Adding...' : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Add Seller
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AdminAddSellerPage;

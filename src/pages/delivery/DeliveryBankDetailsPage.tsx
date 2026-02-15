import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Building2, Edit2, Save, CheckCircle, AlertCircle, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const DeliveryBankDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('bank');
  
  const [bankData, setBankData] = useState({
    accountHolderName: 'Rajesh Kumar',
    accountNumber: '1234567890123456',
    confirmAccountNumber: '1234567890123456',
    ifscCode: 'SBIN0001234',
    bankName: 'State Bank of India',
    branchName: 'Siwan Main Branch',
    isVerified: true,
  });

  const [upiData, setUpiData] = useState({
    upiId: 'rajesh.kumar@upi',
    linkedPhone: '9876543210',
    isVerified: true,
  });

  const handleSave = () => {
    if (activeTab === 'bank') {
      if (bankData.accountNumber !== bankData.confirmAccountNumber) {
        toast({ title: 'Error', description: 'Account numbers do not match', variant: 'destructive' });
        return;
      }
    }
    toast({ title: 'Details Updated', description: 'Your payment details have been saved' });
    setIsEditing(false);
  };

  const maskAccountNumber = (number: string) => {
    if (number.length <= 4) return number;
    return 'XXXX XXXX ' + number.slice(-4);
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-display font-bold text-xl">Payment Details</h1>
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

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="bank">
            <Building2 className="w-4 h-4 mr-2" />
            Bank Account
          </TabsTrigger>
          <TabsTrigger value="upi">
            <Smartphone className="w-4 h-4 mr-2" />
            UPI
          </TabsTrigger>
        </TabsList>

        {/* Bank Account Tab */}
        <TabsContent value="bank" className="mt-4 space-y-4">
          {/* Bank Card Preview */}
          <Card className="bg-gradient-to-br from-slate-800 to-slate-900 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Building2 className="w-8 h-8 opacity-80" />
                {bankData.isVerified && (
                  <Badge className="bg-green-500">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
              <p className="text-white/80 text-sm">Account Number</p>
              <p className="text-xl font-mono font-bold tracking-wider mb-4">
                {isEditing ? bankData.accountNumber : maskAccountNumber(bankData.accountNumber)}
              </p>
              <div className="flex justify-between text-sm">
                <div>
                  <p className="text-white/60 text-xs">Account Holder</p>
                  <p className="font-medium">{bankData.accountHolderName}</p>
                </div>
                <div className="text-right">
                  <p className="text-white/60 text-xs">IFSC</p>
                  <p className="font-medium">{bankData.ifscCode}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bank Details Form */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Bank Account Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-xs text-muted-foreground">Account Holder Name</Label>
                {isEditing ? (
                  <Input
                    value={bankData.accountHolderName}
                    onChange={(e) => setBankData({ ...bankData, accountHolderName: e.target.value })}
                    className="mt-1"
                  />
                ) : (
                  <p className="font-medium mt-1">{bankData.accountHolderName}</p>
                )}
              </div>

              <div>
                <Label className="text-xs text-muted-foreground">Account Number</Label>
                {isEditing ? (
                  <Input
                    type="password"
                    value={bankData.accountNumber}
                    onChange={(e) => setBankData({ ...bankData, accountNumber: e.target.value.replace(/\D/g, '') })}
                    className="mt-1"
                  />
                ) : (
                  <p className="font-medium mt-1">{maskAccountNumber(bankData.accountNumber)}</p>
                )}
              </div>

              {isEditing && (
                <div>
                  <Label className="text-xs text-muted-foreground">Confirm Account Number</Label>
                  <Input
                    value={bankData.confirmAccountNumber}
                    onChange={(e) => setBankData({ ...bankData, confirmAccountNumber: e.target.value.replace(/\D/g, '') })}
                    className="mt-1"
                  />
                </div>
              )}

              <div>
                <Label className="text-xs text-muted-foreground">IFSC Code</Label>
                {isEditing ? (
                  <Input
                    value={bankData.ifscCode}
                    onChange={(e) => setBankData({ ...bankData, ifscCode: e.target.value.toUpperCase() })}
                    className="mt-1"
                    maxLength={11}
                  />
                ) : (
                  <p className="font-medium mt-1">{bankData.ifscCode}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs text-muted-foreground">Bank Name</Label>
                  <p className="font-medium mt-1">{bankData.bankName}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Branch</Label>
                  <p className="font-medium mt-1">{bankData.branchName}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* UPI Tab */}
        <TabsContent value="upi" className="mt-4 space-y-4">
          {/* UPI Card Preview */}
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-6 h-6" />
                  <span className="font-bold">UPI</span>
                </div>
                {upiData.isVerified && (
                  <Badge className="bg-green-500">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
              <p className="text-white/80 text-sm">UPI ID</p>
              <p className="text-xl font-bold mb-2">{upiData.upiId}</p>
              <p className="text-sm text-white/80">
                Linked to: +91 {upiData.linkedPhone}
              </p>
            </CardContent>
          </Card>

          {/* UPI Details Form */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">UPI Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-xs text-muted-foreground">UPI ID</Label>
                {isEditing ? (
                  <Input
                    value={upiData.upiId}
                    onChange={(e) => setUpiData({ ...upiData, upiId: e.target.value })}
                    placeholder="yourname@upi"
                    className="mt-1"
                  />
                ) : (
                  <p className="font-medium mt-1">{upiData.upiId}</p>
                )}
              </div>

              <div>
                <Label className="text-xs text-muted-foreground">Linked Phone Number</Label>
                {isEditing ? (
                  <Input
                    value={upiData.linkedPhone}
                    onChange={(e) => setUpiData({ ...upiData, linkedPhone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                    className="mt-1"
                    maxLength={10}
                  />
                ) : (
                  <p className="font-medium mt-1">+91 {upiData.linkedPhone}</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Info Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-800">Payout Information</p>
              <p className="text-xs text-blue-700 mt-1">
                Earnings are settled weekly every Monday. Minimum withdrawal amount is ₹100. 
                Ensure your bank details are correct to avoid payment delays.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DeliveryBankDetailsPage;

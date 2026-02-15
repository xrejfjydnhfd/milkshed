import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Eye, EyeOff, Mail, Lock, Phone, User, ArrowRight, ChevronLeft, 
  Upload, FileText, Car, CreditCard, MapPin 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

type RegistrationStep = 'personal' | 'vehicle' | 'documents' | 'bank' | 'review';

const DeliveryRegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [step, setStep] = useState<RegistrationStep>('personal');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Personal details
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  
  // Vehicle details
  const [vehicleType, setVehicleType] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  
  // Documents
  const [aadharNumber, setAadharNumber] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [aadharFile, setAadharFile] = useState<File | null>(null);
  const [licenseFile, setLicenseFile] = useState<File | null>(null);
  
  // Bank details
  const [bankAccount, setBankAccount] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [bankName, setBankName] = useState('');
  const [upiId, setUpiId] = useState('');

  const steps = [
    { id: 'personal', label: 'Personal', icon: User },
    { id: 'vehicle', label: 'Vehicle', icon: Car },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'bank', label: 'Bank', icon: CreditCard },
    { id: 'review', label: 'Review', icon: FileText },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === step);

  const validatePersonal = () => {
    if (!name || !lastName || !email || !phone || !password || !city) {
      toast({ title: 'Error', description: 'Please fill all required fields', variant: 'destructive' });
      return false;
    }
    if (phone.length !== 10) {
      toast({ title: 'Error', description: 'Invalid phone number', variant: 'destructive' });
      return false;
    }
    if (password.length < 6) {
      toast({ title: 'Error', description: 'Password must be at least 6 characters', variant: 'destructive' });
      return false;
    }
    return true;
  };

  const validateVehicle = () => {
    if (!vehicleType || !vehicleNumber || !licenseNumber) {
      toast({ title: 'Error', description: 'Please fill all vehicle details', variant: 'destructive' });
      return false;
    }
    return true;
  };

  const validateDocuments = () => {
    if (!aadharNumber || aadharNumber.length !== 12) {
      toast({ title: 'Error', description: 'Please enter valid 12-digit Aadhar number', variant: 'destructive' });
      return false;
    }
    return true;
  };

  const validateBank = () => {
    if (!bankAccount || !ifscCode) {
      toast({ title: 'Error', description: 'Please fill bank details', variant: 'destructive' });
      return false;
    }
    return true;
  };

  const goNext = () => {
    if (step === 'personal' && validatePersonal()) setStep('vehicle');
    else if (step === 'vehicle' && validateVehicle()) setStep('documents');
    else if (step === 'documents' && validateDocuments()) setStep('bank');
    else if (step === 'bank' && validateBank()) setStep('review');
  };

  const goPrevious = () => {
    if (step === 'vehicle') setStep('personal');
    else if (step === 'documents') setStep('vehicle');
    else if (step === 'bank') setStep('documents');
    else if (step === 'review') setStep('bank');
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Create user account
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin,
          data: { name: `${name} ${lastName}`, phone }
        }
      });
      if (error) throw error;
      
      if (data.user) {
        // Create delivery partner profile
        await supabase.from('profiles').insert({
          user_id: data.user.id,
          name: `${name} ${lastName}`,
          email,
          phone,
          address: `${address}, ${city}`,
          role: 'delivery',
          vehicle_type: vehicleType,
          vehicle_number: vehicleNumber,
          license_number: licenseNumber,
          aadhar_number: aadharNumber,
          pan_number: panNumber,
          bank_account: bankAccount,
          ifsc_code: ifscCode,
          is_verified: false,
          is_online: false
        });
        
        toast({ 
          title: 'Registration Successful!', 
          description: 'Your documents are under review. You will be notified once verified.' 
        });
        navigate('/delivery');
      }
    } catch (error: any) {
      toast({ title: 'Registration Failed', description: error.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const renderPersonalStep = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>First Name *</Label>
          <Input
            placeholder="Enter first name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <Label>Last Name *</Label>
          <Input
            placeholder="Enter last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
      </div>
      
      <div>
        <Label>Email *</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>
      
      <div>
        <Label>Phone Number *</Label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="tel"
            placeholder="Enter 10-digit phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
            className="pl-10"
          />
        </div>
      </div>
      
      <div>
        <Label>Password *</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10 pr-10"
          />
          <button 
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            {showPassword ? <EyeOff className="w-4 h-4 text-muted-foreground" /> : <Eye className="w-4 h-4 text-muted-foreground" />}
          </button>
        </div>
      </div>
      
      <div>
        <Label>Address</Label>
        <Input
          placeholder="Enter full address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>
      
      <div>
        <Label>City/Area *</Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Enter city (e.g., Siwan)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>
    </div>
  );

  const renderVehicleStep = () => (
    <div className="space-y-4">
      <div>
        <Label>Vehicle Type *</Label>
        <Select value={vehicleType} onValueChange={setVehicleType}>
          <SelectTrigger>
            <SelectValue placeholder="Select vehicle type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="bicycle">Bicycle</SelectItem>
            <SelectItem value="bike">Bike / Motorcycle</SelectItem>
            <SelectItem value="scooter">Scooter</SelectItem>
            <SelectItem value="e-rickshaw">E-Rickshaw</SelectItem>
            <SelectItem value="tempo">Tempo</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label>Vehicle Number *</Label>
        <Input
          placeholder="Enter vehicle number (e.g., BR XX AB 1234)"
          value={vehicleNumber}
          onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
        />
      </div>
      
      <div>
        <Label>Driving License Number *</Label>
        <Input
          placeholder="Enter driving license number"
          value={licenseNumber}
          onChange={(e) => setLicenseNumber(e.target.value.toUpperCase())}
        />
      </div>
    </div>
  );

  const renderDocumentsStep = () => (
    <div className="space-y-4">
      <div>
        <Label>Aadhar Card Number *</Label>
        <Input
          placeholder="Enter 12-digit Aadhar number"
          value={aadharNumber}
          onChange={(e) => setAadharNumber(e.target.value.replace(/\D/g, '').slice(0, 12))}
        />
      </div>
      
      <div>
        <Label>PAN Number (Optional)</Label>
        <Input
          placeholder="Enter PAN number"
          value={panNumber}
          onChange={(e) => setPanNumber(e.target.value.toUpperCase().slice(0, 10))}
        />
      </div>
      
      <div>
        <Label>Upload Aadhar Card</Label>
        <div className="border-2 border-dashed rounded-lg p-4 text-center">
          <input
            type="file"
            accept="image/*,.pdf"
            className="hidden"
            id="aadhar-upload"
            onChange={(e) => setAadharFile(e.target.files?.[0] || null)}
          />
          <label htmlFor="aadhar-upload" className="cursor-pointer">
            <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">
              {aadharFile ? aadharFile.name : 'Click to upload Aadhar Card'}
            </p>
          </label>
        </div>
      </div>
      
      <div>
        <Label>Upload Driving License</Label>
        <div className="border-2 border-dashed rounded-lg p-4 text-center">
          <input
            type="file"
            accept="image/*,.pdf"
            className="hidden"
            id="license-upload"
            onChange={(e) => setLicenseFile(e.target.files?.[0] || null)}
          />
          <label htmlFor="license-upload" className="cursor-pointer">
            <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">
              {licenseFile ? licenseFile.name : 'Click to upload Driving License'}
            </p>
          </label>
        </div>
      </div>
    </div>
  );

  const renderBankStep = () => (
    <div className="space-y-4">
      <div>
        <Label>Bank Account Number *</Label>
        <Input
          placeholder="Enter bank account number"
          value={bankAccount}
          onChange={(e) => setBankAccount(e.target.value.replace(/\D/g, ''))}
        />
      </div>
      
      <div>
        <Label>IFSC Code *</Label>
        <Input
          placeholder="Enter IFSC code"
          value={ifscCode}
          onChange={(e) => setIfscCode(e.target.value.toUpperCase().slice(0, 11))}
        />
      </div>
      
      <div>
        <Label>Bank Name</Label>
        <Input
          placeholder="Enter bank name"
          value={bankName}
          onChange={(e) => setBankName(e.target.value)}
        />
      </div>
      
      <div>
        <Label>UPI ID (Optional)</Label>
        <Input
          placeholder="Enter UPI ID (e.g., name@upi)"
          value={upiId}
          onChange={(e) => setUpiId(e.target.value)}
        />
      </div>
    </div>
  );

  const renderReviewStep = () => (
    <div className="space-y-4">
      <div className="bg-muted/50 rounded-lg p-4">
        <h4 className="font-medium mb-2">Personal Details</h4>
        <p className="text-sm text-muted-foreground">Name: {name} {lastName}</p>
        <p className="text-sm text-muted-foreground">Email: {email}</p>
        <p className="text-sm text-muted-foreground">Phone: {phone}</p>
        <p className="text-sm text-muted-foreground">City: {city}</p>
      </div>
      
      <div className="bg-muted/50 rounded-lg p-4">
        <h4 className="font-medium mb-2">Vehicle Details</h4>
        <p className="text-sm text-muted-foreground">Type: {vehicleType}</p>
        <p className="text-sm text-muted-foreground">Number: {vehicleNumber}</p>
        <p className="text-sm text-muted-foreground">License: {licenseNumber}</p>
      </div>
      
      <div className="bg-muted/50 rounded-lg p-4">
        <h4 className="font-medium mb-2">Documents</h4>
        <p className="text-sm text-muted-foreground">Aadhar: {aadharNumber}</p>
        <p className="text-sm text-muted-foreground">PAN: {panNumber || 'Not provided'}</p>
      </div>
      
      <div className="bg-muted/50 rounded-lg p-4">
        <h4 className="font-medium mb-2">Bank Details</h4>
        <p className="text-sm text-muted-foreground">Account: ****{bankAccount.slice(-4)}</p>
        <p className="text-sm text-muted-foreground">IFSC: {ifscCode}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-background to-orange-100/50 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/delivery/auth')} className="p-2">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Delivery Partner Registration</h1>
            <p className="text-sm text-muted-foreground">Complete KYC to start earning</p>
          </div>
        </div>
        
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-6">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                i <= currentStepIndex 
                  ? 'bg-orange-500 text-white' 
                  : 'bg-muted text-muted-foreground'
              }`}>
                {i + 1}
              </div>
              {i < steps.length - 1 && (
                <div className={`w-8 h-0.5 ${i < currentStepIndex ? 'bg-orange-500' : 'bg-muted'}`} />
              )}
            </div>
          ))}
        </div>
        
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">
            {step === 'personal' && 'Personal Details'}
            {step === 'vehicle' && 'Vehicle Information'}
            {step === 'documents' && 'Document Verification'}
            {step === 'bank' && 'Bank Details'}
            {step === 'review' && 'Review & Submit'}
          </h2>
          
          {step === 'personal' && renderPersonalStep()}
          {step === 'vehicle' && renderVehicleStep()}
          {step === 'documents' && renderDocumentsStep()}
          {step === 'bank' && renderBankStep()}
          {step === 'review' && renderReviewStep()}
          
          <div className="flex gap-3 mt-6">
            {step !== 'personal' && (
              <Button variant="outline" onClick={goPrevious} className="flex-1">
                Previous
              </Button>
            )}
            
            {step !== 'review' ? (
              <Button onClick={goNext} className="flex-1">
                Next <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={loading} className="flex-1 bg-orange-500 hover:bg-orange-600">
                {loading ? 'Submitting...' : 'Submit Application'}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DeliveryRegisterPage;

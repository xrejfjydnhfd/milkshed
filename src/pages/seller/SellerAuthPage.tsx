import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, User, Store, ArrowRight, Milk, MapPin, Mail, Lock, CreditCard, Building2, FileText, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { cn } from '@/lib/utils';

type AuthMode = 'login' | 'register';
type RegisterStep = 'basic' | 'category' | 'kyc' | 'location' | 'bank';

const productCategories = [
  { value: 'doodh', label: 'दूध (Milk)', emoji: '🥛' },
  { value: 'dahi', label: 'दही (Curd)', emoji: '🥣' },
  { value: 'paneer', label: 'पनीर (Paneer)', emoji: '🧀' },
  { value: 'ghee', label: 'घी (Ghee)', emoji: '🫕' },
  { value: 'sweets', label: 'मिठाई (Sweets)', emoji: '🍬' },
  { value: 'vegetable', label: 'सब्जी (Vegetable)', emoji: '🥬' },
  { value: 'other', label: 'अन्य (Other)', emoji: '📦' },
];

const SellerAuthPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [mode, setMode] = useState<AuthMode>('login');
  const [step, setStep] = useState<RegisterStep>('basic');
  const [loading, setLoading] = useState(false);

  // Basic details
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Categories
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // KYC
  const [panNumber, setPanNumber] = useState('');
  const [gstNumber, setGstNumber] = useState('');
  const [businessName, setBusinessName] = useState('');

  // Location
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);

  // Bank details
  const [bankAccountNumber, setBankAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [accountHolderName, setAccountHolderName] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      toast({ title: 'Error', description: 'Please enter email and password', variant: 'destructive' });
      return;
    }
    
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('user_id', data.user.id)
        .maybeSingle();

      if (profile?.role !== 'seller') {
        await supabase.auth.signOut();
        toast({ title: 'Access Denied', description: 'This login is for sellers only', variant: 'destructive' });
        return;
      }

      toast({ title: 'Welcome Back!', description: 'Login successful' });
      navigate('/seller');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      toast({ title: 'Login Failed', description: errorMessage, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleBasicNext = () => {
    if (!firstName || !lastName || !email || !phone || !password) {
      toast({ title: 'Error', description: 'Please fill all fields', variant: 'destructive' });
      return;
    }
    if (phone.length !== 10) {
      toast({ title: 'Error', description: 'Please enter valid 10-digit phone number', variant: 'destructive' });
      return;
    }
    if (password !== confirmPassword) {
      toast({ title: 'Error', description: 'Passwords do not match', variant: 'destructive' });
      return;
    }
    if (password.length < 6) {
      toast({ title: 'Error', description: 'Password must be at least 6 characters', variant: 'destructive' });
      return;
    }
    setStep('category');
  };

  const handleCategoryNext = () => {
    if (selectedCategories.length === 0) {
      toast({ title: 'Error', description: 'Please select at least one category', variant: 'destructive' });
      return;
    }
    setStep('kyc');
  };

  const handleKycNext = () => {
    if (!panNumber || panNumber.length !== 10) {
      toast({ title: 'Error', description: 'Please enter valid PAN number', variant: 'destructive' });
      return;
    }
    if (!businessName) {
      toast({ title: 'Error', description: 'Please enter business name', variant: 'destructive' });
      return;
    }
    setStep('location');
  };

  const handleLocationNext = () => {
    if (!address || !city || !pincode) {
      toast({ title: 'Error', description: 'Please fill all location fields', variant: 'destructive' });
      return;
    }
    setStep('bank');
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude);
          setLongitude(position.coords.longitude);
          toast({ title: 'Location Captured', description: 'Your location has been saved' });
        },
        () => {
          toast({ title: 'Error', description: 'Could not get location', variant: 'destructive' });
        }
      );
    }
  };

  const handleRegister = async () => {
    if (!bankAccountNumber || !ifscCode || !accountHolderName) {
      toast({ title: 'Error', description: 'Please fill all bank details', variant: 'destructive' });
      return;
    }
    
    setLoading(true);
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/seller`,
          data: {
            name: `${firstName} ${lastName}`,
            role: 'seller',
            phone,
          }
        }
      });

      if (authError) throw authError;

      if (authData.user) {
        await supabase.from('profiles').insert({
          user_id: authData.user.id,
          role: 'seller',
          name: `${firstName} ${lastName}`,
          phone,
          email,
          address: `${address}, ${city} - ${pincode}`,
          pan_number: panNumber,
          bank_account: bankAccountNumber,
          ifsc_code: ifscCode,
          is_verified: false,
        });

        await supabase.from('sellers').insert({
          user_id: authData.user.id,
          business_name: businessName,
          business_category: selectedCategories.join(','),
          address: `${address}, ${city} - ${pincode}`,
          phone,
          email,
          is_verified: false,
          is_active: true,
        });
      }

      toast({ title: 'Registration Successful!', description: 'Your account is pending verification' });
      navigate('/seller');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      toast({ title: 'Registration Failed', description: errorMessage, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const toggleCategory = (value: string) => {
    setSelectedCategories(prev => 
      prev.includes(value) 
        ? prev.filter(c => c !== value)
        : [...prev, value]
    );
  };

  const getStepNumber = () => {
    const steps = ['basic', 'category', 'kyc', 'location', 'bank'];
    return steps.indexOf(step) + 1;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/10 flex flex-col">
      {/* Header */}
      <div className="p-6 pt-12">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center">
            <Milk className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">Doodh Wala</h1>
            <p className="text-sm text-muted-foreground">Seller Portal</p>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      {mode === 'register' && (
        <div className="px-6 mb-4">
          <div className="flex items-center justify-between">
            {['Basic', 'Category', 'KYC', 'Location', 'Bank'].map((label, idx) => (
              <div key={label} className="flex items-center">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                  idx + 1 <= getStepNumber() 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted text-muted-foreground"
                )}>
                  {idx + 1 < getStepNumber() ? <CheckCircle className="w-4 h-4" /> : idx + 1}
                </div>
                {idx < 4 && (
                  <div className={cn(
                    "w-8 h-1 mx-1",
                    idx + 1 < getStepNumber() ? "bg-primary" : "bg-muted"
                  )} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-1">
            {['Basic', 'Category', 'KYC', 'Location', 'Bank'].map((label) => (
              <span key={label} className="text-xs text-muted-foreground">{label}</span>
            ))}
          </div>
        </div>
      )}

      {/* Auth Form */}
      <div className="flex-1 p-6">
        <div className="bg-card rounded-3xl p-6 shadow-elegant">
          {/* Login Form */}
          {mode === 'login' && (
            <>
              <h2 className="font-display text-xl font-bold mb-1">Seller Login</h2>
              <p className="text-muted-foreground text-sm mb-6">Enter your credentials to login</p>
              <div className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
                <Button 
                  onClick={handleLogin} 
                  className="w-full h-12 text-base"
                  disabled={loading}
                >
                  {loading ? 'Logging in...' : 'Login'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </>
          )}

          {/* Register - Step 1: Basic Details */}
          {mode === 'register' && step === 'basic' && (
            <>
              <h2 className="font-display text-xl font-bold mb-1">Create Account</h2>
              <p className="text-muted-foreground text-sm mb-6">Enter your basic details</p>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>First Name</Label>
                    <Input
                      placeholder="First Name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="h-12"
                    />
                  </div>
                  <div>
                    <Label>Last Name</Label>
                    <Input
                      placeholder="Last Name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="h-12"
                    />
                  </div>
                </div>
                <div>
                  <Label>Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-12"
                    />
                  </div>
                </div>
                <div>
                  <Label>Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <span className="absolute left-10 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">+91</span>
                    <Input
                      type="tel"
                      placeholder="Mobile Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="pl-20 h-12"
                    />
                  </div>
                </div>
                <div>
                  <Label>Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type="password"
                      placeholder="Create Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 h-12"
                    />
                  </div>
                </div>
                <div>
                  <Label>Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type="password"
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10 h-12"
                    />
                  </div>
                </div>
                <Button onClick={handleBasicNext} className="w-full h-12 text-base">
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </>
          )}

          {/* Register - Step 2: Category Selection */}
          {mode === 'register' && step === 'category' && (
            <>
              <h2 className="font-display text-xl font-bold mb-1">Select Categories</h2>
              <p className="text-muted-foreground text-sm mb-6">What products will you sell?</p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {productCategories.map((cat) => (
                  <div
                    key={cat.value}
                    onClick={() => toggleCategory(cat.value)}
                    className={cn(
                      "p-4 rounded-xl border-2 cursor-pointer transition-all",
                      selectedCategories.includes(cat.value)
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <span className="text-3xl block mb-2">{cat.emoji}</span>
                    <p className="font-medium text-sm">{cat.label}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep('basic')} className="flex-1 h-12">
                  Back
                </Button>
                <Button onClick={handleCategoryNext} className="flex-1 h-12">
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </>
          )}

          {/* Register - Step 3: KYC */}
          {mode === 'register' && step === 'kyc' && (
            <>
              <h2 className="font-display text-xl font-bold mb-1">KYC Details</h2>
              <p className="text-muted-foreground text-sm mb-6">Enter your business verification details</p>
              <div className="space-y-4">
                <div>
                  <Label>Business Name</Label>
                  <div className="relative">
                    <Store className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Your Business Name"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="pl-10 h-12"
                    />
                  </div>
                </div>
                <div>
                  <Label>PAN Number</Label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="ABCDE1234F"
                      value={panNumber}
                      onChange={(e) => setPanNumber(e.target.value.toUpperCase().slice(0, 10))}
                      className="pl-10 h-12 uppercase"
                    />
                  </div>
                </div>
                <div>
                  <Label>GST Number (Optional)</Label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="22AAAAA0000A1Z5"
                      value={gstNumber}
                      onChange={(e) => setGstNumber(e.target.value.toUpperCase())}
                      className="pl-10 h-12 uppercase"
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => setStep('category')} className="flex-1 h-12">
                  Back
                </Button>
                <Button onClick={handleKycNext} className="flex-1 h-12">
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </>
          )}

          {/* Register - Step 4: Location */}
          {mode === 'register' && step === 'location' && (
            <>
              <h2 className="font-display text-xl font-bold mb-1">Business Location</h2>
              <p className="text-muted-foreground text-sm mb-6">Enter your business address</p>
              <div className="space-y-4">
                <div>
                  <Label>Full Address</Label>
                  <Input
                    placeholder="Shop/Building, Street, Area"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="h-12"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>City</Label>
                    <Input
                      placeholder="City"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="h-12"
                    />
                  </div>
                  <div>
                    <Label>Pincode</Label>
                    <Input
                      placeholder="Pincode"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="h-12"
                    />
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={getCurrentLocation}
                  className="w-full h-12"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  {latitude ? 'Location Captured ✓' : 'Get Current Location'}
                </Button>
              </div>
              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => setStep('kyc')} className="flex-1 h-12">
                  Back
                </Button>
                <Button onClick={handleLocationNext} className="flex-1 h-12">
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </>
          )}

          {/* Register - Step 5: Bank Details */}
          {mode === 'register' && step === 'bank' && (
            <>
              <h2 className="font-display text-xl font-bold mb-1">Bank Details</h2>
              <p className="text-muted-foreground text-sm mb-6">Enter your bank account for payments</p>
              <div className="space-y-4">
                <div>
                  <Label>Account Holder Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Account Holder Name"
                      value={accountHolderName}
                      onChange={(e) => setAccountHolderName(e.target.value)}
                      className="pl-10 h-12"
                    />
                  </div>
                </div>
                <div>
                  <Label>Bank Account Number</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Account Number"
                      value={bankAccountNumber}
                      onChange={(e) => setBankAccountNumber(e.target.value.replace(/\D/g, ''))}
                      className="pl-10 h-12"
                    />
                  </div>
                </div>
                <div>
                  <Label>IFSC Code</Label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="IFSC Code"
                      value={ifscCode}
                      onChange={(e) => setIfscCode(e.target.value.toUpperCase())}
                      className="pl-10 h-12 uppercase"
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => setStep('location')} className="flex-1 h-12">
                  Back
                </Button>
                <Button onClick={handleRegister} className="flex-1 h-12" disabled={loading}>
                  {loading ? 'Registering...' : 'Submit'}
                  <CheckCircle className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </>
          )}
        </div>

        {/* Toggle Login/Register */}
        {(mode === 'login' || (mode === 'register' && step === 'basic')) && (
          <div className="mt-6 text-center">
            <p className="text-muted-foreground">
              {mode === 'login' ? "Don't have a seller account?" : 'Already registered?'}
              <button
                onClick={() => {
                  setMode(mode === 'login' ? 'register' : 'login');
                  setStep('basic');
                }}
                className="text-primary font-semibold ml-2"
              >
                {mode === 'login' ? 'Register Now' : 'Login'}
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerAuthPage;

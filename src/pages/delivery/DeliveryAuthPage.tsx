import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, User, ArrowRight, Truck, FileText, CreditCard, Mail, Lock, MapPin, Camera, Upload, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent } from '@/components/ui/card';

type AuthMode = 'login' | 'register';
type AuthStep = 'phone' | 'otp' | 'details' | 'kyc' | 'location' | 'bank';

const DeliveryAuthPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [mode, setMode] = useState<AuthMode>('login');
  const [step, setStep] = useState<AuthStep>('phone');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    vehicleType: 'bike',
    vehicleNumber: '',
    area: '',
    city: 'Siwan',
  });
  const [kycData, setKycData] = useState({
    aadharFront: null as File | null,
    aadharBack: null as File | null,
    drivingLicense: null as File | null,
    panCard: null as File | null,
    aadharNumber: '',
    licenseNumber: '',
    panNumber: '',
  });
  const [locationData, setLocationData] = useState({
    address: '',
    pincode: '',
    latitude: '',
    longitude: '',
  });
  const [bankData, setBankData] = useState({
    accountNumber: '',
    confirmAccountNumber: '',
    ifscCode: '',
    accountHolderName: '',
    upiId: '',
  });
  const [loading, setLoading] = useState(false);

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

      if (profile?.role !== 'delivery') {
        await supabase.auth.signOut();
        toast({ title: 'Access Denied', description: 'This login is for delivery partners only', variant: 'destructive' });
        return;
      }

      toast({ title: 'Welcome Back!', description: 'Login successful' });
      navigate('/delivery');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      toast({ title: 'Login Failed', description: errorMessage, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleSendOTP = () => {
    if (phone.length !== 10) {
      toast({ title: 'Invalid Phone', description: 'Please enter a valid 10-digit phone number', variant: 'destructive' });
      return;
    }
    if (!email || !password) {
      toast({ title: 'Error', description: 'Please enter email and password', variant: 'destructive' });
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
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
      toast({ title: 'OTP Sent', description: 'OTP sent to +91 ' + phone });
    }, 1000);
  };

  const handleVerifyOTP = () => {
    if (otp !== '123456') {
      toast({ title: 'Invalid OTP', description: 'Please enter correct OTP (123456 for demo)', variant: 'destructive' });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('details');
    }, 1000);
  };

  const handleDetailsSubmit = () => {
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      toast({ title: 'Error', description: 'Please enter your full name', variant: 'destructive' });
      return;
    }
    if (!formData.area.trim()) {
      toast({ title: 'Error', description: 'Please enter your area/city', variant: 'destructive' });
      return;
    }
    setStep('kyc');
  };

  const handleKYCSubmit = () => {
    if (!kycData.aadharNumber || kycData.aadharNumber.length !== 12) {
      toast({ title: 'Error', description: 'Please enter valid 12-digit Aadhar number', variant: 'destructive' });
      return;
    }
    if (!kycData.licenseNumber) {
      toast({ title: 'Error', description: 'Please enter Driving License number', variant: 'destructive' });
      return;
    }
    setStep('location');
  };

  const handleLocationSubmit = () => {
    if (!locationData.address.trim() || !locationData.pincode.trim()) {
      toast({ title: 'Error', description: 'Please enter your address and pincode', variant: 'destructive' });
      return;
    }
    setStep('bank');
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationData({
            ...locationData,
            latitude: position.coords.latitude.toFixed(6),
            longitude: position.coords.longitude.toFixed(6),
          });
          toast({ title: 'Location Captured', description: 'GPS coordinates saved' });
          setLoading(false);
        },
        (error) => {
          toast({ title: 'Location Error', description: 'Could not get your location', variant: 'destructive' });
          setLoading(false);
        }
      );
    }
  };

  const handleRegister = async () => {
    if (!bankData.accountNumber || !bankData.ifscCode || !bankData.accountHolderName) {
      toast({ title: 'Error', description: 'Please fill all bank details', variant: 'destructive' });
      return;
    }
    if (bankData.accountNumber !== bankData.confirmAccountNumber) {
      toast({ title: 'Error', description: 'Account numbers do not match', variant: 'destructive' });
      return;
    }
    
    setLoading(true);
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/delivery`,
          data: {
            name: `${formData.firstName} ${formData.lastName}`,
            role: 'delivery',
            phone,
          }
        }
      });

      if (authError) throw authError;

      if (authData.user) {
        const { error: profileError } = await supabase.from('profiles').insert({
          user_id: authData.user.id,
          role: 'delivery',
          name: `${formData.firstName} ${formData.lastName}`,
          phone,
          email,
          address: locationData.address,
          vehicle_type: formData.vehicleType,
          vehicle_number: formData.vehicleNumber,
          license_number: kycData.licenseNumber,
          aadhar_number: kycData.aadharNumber,
          pan_number: kycData.panNumber,
          bank_account: bankData.accountNumber,
          ifsc_code: bankData.ifscCode,
          is_verified: false,
          is_online: false,
        });

        if (profileError) {
          console.error('Profile creation error:', profileError);
        }
      }

      toast({ title: 'Registration Submitted!', description: 'Your application is under review. Please check your email to verify.' });
      setMode('login');
      setStep('phone');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      toast({ title: 'Registration Failed', description: errorMessage, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const getStepNumber = () => {
    const steps = ['phone', 'otp', 'details', 'kyc', 'location', 'bank'];
    return steps.indexOf(step) + 1;
  };

  const totalSteps = 6;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500/10 via-background to-primary/10 flex flex-col">
      {/* Header */}
      <div className="p-6 pt-12">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
            <Truck className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">Doodh Wala Partner</h1>
            <p className="text-sm text-muted-foreground">Delivery Partner App</p>
          </div>
        </div>
      </div>

      {/* Progress Bar for Registration */}
      {mode === 'register' && step !== 'phone' && (
        <div className="px-6 mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Step {getStepNumber()} of {totalSteps}</span>
            <span className="text-sm font-medium text-orange-500">{Math.round((getStepNumber() / totalSteps) * 100)}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-300"
              style={{ width: `${(getStepNumber() / totalSteps) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Auth Form */}
      <div className="flex-1 p-6 overflow-auto">
        <div className="bg-card rounded-3xl p-6 shadow-elegant">
          <h2 className="font-display text-xl font-bold mb-1">
            {mode === 'login' ? 'Partner Login' : 'Become a Partner'}
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            {mode === 'login' && 'Enter your credentials to login'}
            {mode === 'register' && step === 'phone' && 'Enter your details to register'}
            {step === 'otp' && 'Enter the 6-digit OTP sent to your phone'}
            {step === 'details' && 'Enter your personal & area details'}
            {step === 'kyc' && 'Upload your KYC documents'}
            {step === 'location' && 'Enter your location details'}
            {step === 'bank' && 'Enter your bank details for payouts'}
          </p>

          {/* Login Form */}
          {mode === 'login' && (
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
                className="w-full h-12 text-base bg-orange-500 hover:bg-orange-600"
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {/* Registration - Phone Input */}
          {mode === 'register' && step === 'phone' && (
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm font-medium">+91</span>
                </div>
                <Input
                  type="tel"
                  placeholder="Enter mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="pl-20 h-12 text-lg"
                  maxLength={10}
                />
              </div>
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
              <Button 
                onClick={handleSendOTP} 
                className="w-full h-12 text-base bg-orange-500 hover:bg-orange-600"
                disabled={loading || phone.length !== 10 || !email || !password}
              >
                {loading ? 'Sending...' : 'Send OTP'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {/* OTP Input */}
          {step === 'otp' && (
            <div className="space-y-4">
              <div className="flex justify-center">
                <InputOTP value={otp} onChange={setOtp} maxLength={6}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>
              <p className="text-center text-sm text-muted-foreground">
                OTP sent to +91 {phone}
                <button onClick={() => setStep('phone')} className="text-orange-500 ml-2 font-medium">Change</button>
              </p>
              <p className="text-center text-xs text-muted-foreground">Demo OTP: 123456</p>
              <Button 
                onClick={handleVerifyOTP} 
                className="w-full h-12 text-base bg-orange-500 hover:bg-orange-600"
                disabled={loading || otp.length !== 6}
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </Button>
            </div>
          )}

          {/* Personal Details + Area */}
          {step === 'details' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  type="text"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  className="h-12"
                />
                <Input
                  type="text"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  className="h-12"
                />
              </div>
              
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Area / Locality (e.g., Siwan)"
                  value={formData.area}
                  onChange={(e) => setFormData({...formData, area: e.target.value})}
                  className="pl-10 h-12"
                />
              </div>

              <select 
                className="w-full h-12 px-3 rounded-md border border-input bg-background"
                value={formData.vehicleType}
                onChange={(e) => setFormData({...formData, vehicleType: e.target.value})}
              >
                <option value="bike">🏍️ Bike</option>
                <option value="scooter">🛵 Scooter</option>
                <option value="cycle">🚲 Bicycle</option>
                <option value="van">🚐 Van</option>
              </select>

              <Input
                type="text"
                placeholder="Vehicle Number (e.g., BR12AB1234)"
                value={formData.vehicleNumber}
                onChange={(e) => setFormData({...formData, vehicleNumber: e.target.value.toUpperCase()})}
                className="h-12"
              />

              <Button 
                onClick={handleDetailsSubmit} 
                className="w-full h-12 text-base bg-orange-500 hover:bg-orange-600"
              >
                Continue to KYC
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {/* KYC Documents */}
          {step === 'kyc' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <FileText className="w-4 h-4" />
                <span>Upload KYC Documents</span>
              </div>

              {/* Aadhar Card */}
              <Card className="border-dashed">
                <CardContent className="p-4">
                  <p className="font-medium text-sm mb-2">Aadhar Card</p>
                  <Input
                    type="text"
                    placeholder="12-digit Aadhar Number"
                    value={kycData.aadharNumber}
                    onChange={(e) => setKycData({...kycData, aadharNumber: e.target.value.replace(/\D/g, '').slice(0, 12)})}
                    className="h-10 mb-2"
                    maxLength={12}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex flex-col items-center gap-2 p-3 border border-dashed rounded-lg cursor-pointer hover:bg-muted/50">
                      <Upload className="w-5 h-5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Front Side</span>
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => setKycData({...kycData, aadharFront: e.target.files?.[0] || null})} />
                      {kycData.aadharFront && <CheckCircle className="w-4 h-4 text-green-500" />}
                    </label>
                    <label className="flex flex-col items-center gap-2 p-3 border border-dashed rounded-lg cursor-pointer hover:bg-muted/50">
                      <Upload className="w-5 h-5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Back Side</span>
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => setKycData({...kycData, aadharBack: e.target.files?.[0] || null})} />
                      {kycData.aadharBack && <CheckCircle className="w-4 h-4 text-green-500" />}
                    </label>
                  </div>
                </CardContent>
              </Card>

              {/* Driving License */}
              <Card className="border-dashed">
                <CardContent className="p-4">
                  <p className="font-medium text-sm mb-2">Driving License</p>
                  <Input
                    type="text"
                    placeholder="License Number"
                    value={kycData.licenseNumber}
                    onChange={(e) => setKycData({...kycData, licenseNumber: e.target.value.toUpperCase()})}
                    className="h-10 mb-2"
                  />
                  <label className="flex flex-col items-center gap-2 p-4 border border-dashed rounded-lg cursor-pointer hover:bg-muted/50">
                    <Camera className="w-6 h-6 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Upload DL Image</span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => setKycData({...kycData, drivingLicense: e.target.files?.[0] || null})} />
                    {kycData.drivingLicense && <CheckCircle className="w-4 h-4 text-green-500" />}
                  </label>
                </CardContent>
              </Card>

              {/* PAN Card */}
              <Card className="border-dashed">
                <CardContent className="p-4">
                  <p className="font-medium text-sm mb-2">PAN Card (Optional)</p>
                  <Input
                    type="text"
                    placeholder="PAN Number"
                    value={kycData.panNumber}
                    onChange={(e) => setKycData({...kycData, panNumber: e.target.value.toUpperCase().slice(0, 10)})}
                    className="h-10 mb-2"
                    maxLength={10}
                  />
                  <label className="flex flex-col items-center gap-2 p-4 border border-dashed rounded-lg cursor-pointer hover:bg-muted/50">
                    <Camera className="w-6 h-6 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Upload PAN Image</span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => setKycData({...kycData, panCard: e.target.files?.[0] || null})} />
                    {kycData.panCard && <CheckCircle className="w-4 h-4 text-green-500" />}
                  </label>
                </CardContent>
              </Card>

              <Button 
                onClick={handleKYCSubmit} 
                className="w-full h-12 text-base bg-orange-500 hover:bg-orange-600"
              >
                Continue to Location
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {/* Location */}
          {step === 'location' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <MapPin className="w-4 h-4" />
                <span>Your Location</span>
              </div>

              <Input
                type="text"
                placeholder="Full Address"
                value={locationData.address}
                onChange={(e) => setLocationData({...locationData, address: e.target.value})}
                className="h-12"
              />

              <Input
                type="text"
                placeholder="Pincode"
                value={locationData.pincode}
                onChange={(e) => setLocationData({...locationData, pincode: e.target.value.replace(/\D/g, '').slice(0, 6)})}
                className="h-12"
                maxLength={6}
              />

              <Button 
                variant="outline" 
                className="w-full h-12"
                onClick={getCurrentLocation}
                disabled={loading}
              >
                <MapPin className="w-4 h-4 mr-2" />
                {loading ? 'Getting Location...' : 'Get Current Location (GPS)'}
              </Button>

              {locationData.latitude && locationData.longitude && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <p className="text-sm text-green-700">
                    ✅ GPS Location Captured
                  </p>
                  <p className="text-xs text-green-600">
                    Lat: {locationData.latitude}, Long: {locationData.longitude}
                  </p>
                </div>
              )}

              <Button 
                onClick={handleLocationSubmit} 
                className="w-full h-12 text-base bg-orange-500 hover:bg-orange-600"
              >
                Continue to Bank Details
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {/* Bank Details */}
          {step === 'bank' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <CreditCard className="w-4 h-4" />
                <span>Bank Details for Payouts</span>
              </div>

              <Input
                type="text"
                placeholder="Account Holder Name"
                value={bankData.accountHolderName}
                onChange={(e) => setBankData({...bankData, accountHolderName: e.target.value})}
                className="h-12"
              />

              <Input
                type="text"
                placeholder="Bank Account Number"
                value={bankData.accountNumber}
                onChange={(e) => setBankData({...bankData, accountNumber: e.target.value.replace(/\D/g, '')})}
                className="h-12"
              />

              <Input
                type="text"
                placeholder="Confirm Account Number"
                value={bankData.confirmAccountNumber}
                onChange={(e) => setBankData({...bankData, confirmAccountNumber: e.target.value.replace(/\D/g, '')})}
                className="h-12"
              />

              <Input
                type="text"
                placeholder="IFSC Code"
                value={bankData.ifscCode}
                onChange={(e) => setBankData({...bankData, ifscCode: e.target.value.toUpperCase().slice(0, 11)})}
                className="h-12"
                maxLength={11}
              />

              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">OR</span>
              </div>

              <Input
                type="text"
                placeholder="UPI ID (e.g., name@upi)"
                value={bankData.upiId}
                onChange={(e) => setBankData({...bankData, upiId: e.target.value})}
                className="h-12"
              />

              <Button 
                onClick={handleRegister} 
                className="w-full h-12 text-base bg-orange-500 hover:bg-orange-600"
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Submit Application'}
                <CheckCircle className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </div>

        {/* Toggle Login/Register */}
        {(mode === 'login' || (mode === 'register' && step === 'phone')) && (
          <div className="mt-6 text-center">
            <p className="text-muted-foreground">
              {mode === 'login' ? "New partner?" : 'Already registered?'}
              <button
                onClick={() => {
                  setMode(mode === 'login' ? 'register' : 'login');
                  setStep('phone');
                }}
                className="text-orange-500 font-semibold ml-2"
              >
                {mode === 'login' ? 'Register' : 'Login'}
              </button>
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-6 text-center">
        <p className="text-xs text-muted-foreground">
          By continuing, you agree to our Partner Terms and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default DeliveryAuthPage;

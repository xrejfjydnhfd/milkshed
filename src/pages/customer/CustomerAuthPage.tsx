import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, Phone, User, ArrowRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

type AuthStep = 'welcome' | 'phone' | 'otp' | 'login' | 'register' | 'forgotPassword';

const CustomerAuthPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [step, setStep] = useState<AuthStep>('welcome');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Form fields
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handlePhoneSubmit = async () => {
    if (phone.length !== 10) {
      toast({ title: 'Invalid phone number', description: 'Please enter a valid 10-digit phone number', variant: 'destructive' });
      return;
    }
    setLoading(true);
    // Simulate OTP send
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
      toast({ title: 'OTP Sent', description: 'Please enter the OTP sent to your phone' });
    }, 1000);
  };

  const handleOtpVerify = async () => {
    if (otp.length !== 6) {
      toast({ title: 'Invalid OTP', description: 'Please enter a valid 6-digit OTP', variant: 'destructive' });
      return;
    }
    setLoading(true);
    // Demo: Accept any 6-digit OTP
    setTimeout(() => {
      setLoading(false);
      toast({ title: 'Phone Verified!', description: 'Please complete your registration' });
      setStep('register');
    }, 1000);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      toast({ title: 'Error', description: 'Please fill all fields', variant: 'destructive' });
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      
      // Check if user has customer profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', data.user.id)
        .single();
      
      if (profile?.role !== 'customer') {
        toast({ title: 'Access Denied', description: 'Please use the customer app', variant: 'destructive' });
        await supabase.auth.signOut();
        return;
      }
      
      toast({ title: 'Welcome back!', description: 'Login successful' });
      navigate('/app');
    } catch (error: any) {
      toast({ title: 'Login Failed', description: error.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!name || !email || !password || !phone) {
      toast({ title: 'Error', description: 'Please fill all fields', variant: 'destructive' });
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
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin,
          data: { name, phone }
        }
      });
      if (error) throw error;
      
      if (data.user) {
        // Create profile
        await supabase.from('profiles').insert({
          user_id: data.user.id,
          name,
          email,
          phone,
          role: 'customer'
        });
        
        toast({ title: 'Account Created!', description: 'Welcome to Doodh Wala' });
        navigate('/app');
      }
    } catch (error: any) {
      toast({ title: 'Registration Failed', description: error.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      toast({ title: 'Error', description: 'Please enter your email', variant: 'destructive' });
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`
      });
      if (error) throw error;
      toast({ title: 'Email Sent', description: 'Check your email for password reset link' });
      setStep('login');
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const renderWelcome = () => (
    <div className="flex flex-col items-center text-center space-y-6">
      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-4">
        <span className="text-4xl">🥛</span>
      </div>
      <h1 className="text-2xl font-bold text-foreground">Welcome to Doodh Wala</h1>
      <p className="text-muted-foreground">Fresh dairy & groceries delivered to your doorstep</p>
      
      <div className="w-full space-y-3 mt-8">
        <Button 
          className="w-full h-12 text-base"
          onClick={() => setStep('phone')}
        >
          <Phone className="w-5 h-5 mr-2" />
          Continue with Phone
        </Button>
        <Button 
          variant="outline" 
          className="w-full h-12 text-base"
          onClick={() => setStep('login')}
        >
          <Mail className="w-5 h-5 mr-2" />
          Continue with Email
        </Button>
      </div>
      
      <p className="text-xs text-muted-foreground mt-4">
        By continuing, you agree to our Terms & Privacy Policy
      </p>
    </div>
  );

  const renderPhoneStep = () => (
    <div className="space-y-6">
      <button onClick={() => setStep('welcome')} className="flex items-center text-muted-foreground">
        <ChevronLeft className="w-5 h-5" />
        Back
      </button>
      
      <div className="text-center">
        <h2 className="text-xl font-bold">Enter your mobile number</h2>
        <p className="text-sm text-muted-foreground mt-1">We'll send you an OTP to verify</p>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center border rounded-lg overflow-hidden">
          <span className="px-3 py-3 bg-muted text-sm font-medium">+91</span>
          <Input
            type="tel"
            placeholder="Enter mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
            className="border-0 focus-visible:ring-0"
          />
        </div>
        
        <Button 
          className="w-full h-12" 
          onClick={handlePhoneSubmit}
          disabled={loading || phone.length !== 10}
        >
          {loading ? 'Sending OTP...' : 'Get OTP'}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );

  const renderOtpStep = () => (
    <div className="space-y-6">
      <button onClick={() => setStep('phone')} className="flex items-center text-muted-foreground">
        <ChevronLeft className="w-5 h-5" />
        Back
      </button>
      
      <div className="text-center">
        <h2 className="text-xl font-bold">Verify OTP</h2>
        <p className="text-sm text-muted-foreground mt-1">Enter the OTP sent to +91 {phone}</p>
      </div>
      
      <div className="space-y-4">
        <Input
          type="text"
          placeholder="Enter 6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
          className="text-center text-2xl tracking-widest h-14"
          maxLength={6}
        />
        
        <Button 
          className="w-full h-12" 
          onClick={handleOtpVerify}
          disabled={loading || otp.length !== 6}
        >
          {loading ? 'Verifying...' : 'Verify OTP'}
        </Button>
        
        <button className="w-full text-center text-sm text-primary">
          Resend OTP in 30s
        </button>
      </div>
    </div>
  );

  const renderLoginStep = () => (
    <div className="space-y-6">
      <button onClick={() => setStep('welcome')} className="flex items-center text-muted-foreground">
        <ChevronLeft className="w-5 h-5" />
        Back
      </button>
      
      <div className="text-center">
        <h2 className="text-xl font-bold">Welcome Back</h2>
        <p className="text-sm text-muted-foreground mt-1">Login to your account</p>
      </div>
      
      <div className="space-y-4">
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 h-12"
          />
        </div>
        
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10 pr-10 h-12"
          />
          <button 
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            {showPassword ? <EyeOff className="w-5 h-5 text-muted-foreground" /> : <Eye className="w-5 h-5 text-muted-foreground" />}
          </button>
        </div>
        
        <button 
          className="text-sm text-primary text-right w-full"
          onClick={() => setStep('forgotPassword')}
        >
          Forgot Password?
        </button>
        
        <Button 
          className="w-full h-12" 
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Login'}
        </Button>
        
        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{' '}
          <button className="text-primary font-medium" onClick={() => setStep('register')}>
            Register
          </button>
        </p>
      </div>
    </div>
  );

  const renderRegisterStep = () => (
    <div className="space-y-6">
      <button onClick={() => setStep('welcome')} className="flex items-center text-muted-foreground">
        <ChevronLeft className="w-5 h-5" />
        Back
      </button>
      
      <div className="text-center">
        <h2 className="text-xl font-bold">Create Account</h2>
        <p className="text-sm text-muted-foreground mt-1">Join Doodh Wala today</p>
      </div>
      
      <div className="space-y-4">
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="pl-10 h-12"
          />
        </div>
        
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
            className="pl-10 h-12"
          />
        </div>
        
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 h-12"
          />
        </div>
        
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10 pr-10 h-12"
          />
          <button 
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            {showPassword ? <EyeOff className="w-5 h-5 text-muted-foreground" /> : <Eye className="w-5 h-5 text-muted-foreground" />}
          </button>
        </div>
        
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="pl-10 h-12"
          />
        </div>
        
        <Button 
          className="w-full h-12" 
          onClick={handleRegister}
          disabled={loading}
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </Button>
        
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <button className="text-primary font-medium" onClick={() => setStep('login')}>
            Login
          </button>
        </p>
      </div>
    </div>
  );

  const renderForgotPassword = () => (
    <div className="space-y-6">
      <button onClick={() => setStep('login')} className="flex items-center text-muted-foreground">
        <ChevronLeft className="w-5 h-5" />
        Back
      </button>
      
      <div className="text-center">
        <h2 className="text-xl font-bold">Reset Password</h2>
        <p className="text-sm text-muted-foreground mt-1">Enter your email to receive reset link</p>
      </div>
      
      <div className="space-y-4">
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 h-12"
          />
        </div>
        
        <Button 
          className="w-full h-12" 
          onClick={handleForgotPassword}
          disabled={loading}
        >
          {loading ? 'Sending...' : 'Send Reset Link'}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10 flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md p-6 shadow-xl">
        {step === 'welcome' && renderWelcome()}
        {step === 'phone' && renderPhoneStep()}
        {step === 'otp' && renderOtpStep()}
        {step === 'login' && renderLoginStep()}
        {step === 'register' && renderRegisterStep()}
        {step === 'forgotPassword' && renderForgotPassword()}
      </Card>
      
      <p className="mt-6 text-xs text-muted-foreground">
        © 2024 Doodh Wala. All rights reserved.
      </p>
    </div>
  );
};

export default CustomerAuthPage;

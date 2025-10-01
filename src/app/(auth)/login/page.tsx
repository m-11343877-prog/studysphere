
// src/app/(auth)/login/page.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import { Loader2, BookOpen, GraduationCap, Mail, Lock, User, UserPlus, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-1.5c-1 0-1.5.5-1.5 1.5V12h3l-.5 3h-2.5v6.95A10.02 10.02 0 0 0 22 12z"/>
    </svg>
);


export default function UnifiedAuthPageV2() {
  const { login, signup } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  
  // Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [isLoginLoading, setIsLoginLoading] = useState(false);

  // Signup State
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [isSignupLoading, setIsSignupLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoginLoading(true);
    const { success, error } = await login(loginEmail, loginPassword);
    setIsLoginLoading(false);

    if (success) {
      router.push("/");
    } else {
      toast({
        title: "Login Failed",
        description: error || "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSignupLoading(true);

    const isStudent = signupEmail.endsWith('@moe-dl.edu.my');
    const role = isStudent ? 'student' : 'teacher';

    if (!signupName) {
      toast({
        title: "Name is required",
        variant: "destructive",
      });
      setIsSignupLoading(false);
      return;
    }

    const { success, error } = await signup(signupEmail, signupPassword, { name: signupName, school: 'Not Set', role });
    
    if (success) {
      toast({
        title: "Account Created!",
        description: "Welcome! Let's set up your interests.",
      });
      router.push("/interests");
    } else {
      toast({
        title: "Signup Failed",
        description: error || "Could not create an account. Please try again.",
        variant: "destructive",
      });
    }
    setIsSignupLoading(false);
  };


  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-auth-gradient-alt">
      <div className="login-container relative w-full max-w-md bg-card rounded-2xl p-8 sm:p-10 shadow-2xl overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-accent"></div>
        <GraduationCap className="absolute -top-8 -right-8 text-8xl text-primary/5" />
        <BookOpen className="absolute -bottom-8 -left-8 text-8xl text-accent/10" />

        <div className="flex items-center justify-center gap-3 mb-6">
          <GraduationCap className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline text-primary">StudySphere</h1>
        </div>

        <h2 className="text-xl font-semibold text-center text-primary/90">
          {activeTab === 'login' ? 'Welcome Back' : 'Create an Account'}
        </h2>
        <p className="text-muted-foreground text-center text-sm mb-6">
          {activeTab === 'login' ? 'Sign in to continue your learning journey.' : 'Join our community to get started.'}
        </p>

        <div className="flex p-1 mb-6 rounded-lg bg-muted">
          <button onClick={() => setActiveTab('login')} className={cn('tab', activeTab === 'login' && 'active')}>Sign In</button>
          <button onClick={() => setActiveTab('signup')} className={cn('tab', activeTab === 'signup' && 'active')}>Sign Up</button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className={cn('space-y-4', activeTab === 'login' ? 'block' : 'hidden')}>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="email"
              placeholder="Email Address"
              className="pl-11 h-12 bg-muted/50 focus:bg-card"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              disabled={isLoginLoading}
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="password"
              placeholder="Password"
              className="pl-11 h-12 bg-muted/50 focus:bg-card"
              required
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              disabled={isLoginLoading}
            />
          </div>
          <div className="flex justify-end items-center text-sm">
            <Link href="#" className="text-primary hover:underline font-medium">Forgot password?</Link>
          </div>
          <Button type="submit" className="w-full h-12 text-base font-bold" disabled={isLoginLoading}>
            {isLoginLoading ? <Loader2 className="animate-spin" /> : <LogIn />}
            Sign In
          </Button>
        </form>

        {/* Signup Form */}
        <form onSubmit={handleSignup} className={cn('space-y-4', activeTab === 'signup' ? 'block' : 'hidden')}>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Full Name"
              className="pl-11 h-12 bg-muted/50 focus:bg-card"
              required
              value={signupName}
              onChange={(e) => setSignupName(e.target.value)}
              disabled={isSignupLoading}
            />
          </div>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="email"
              placeholder="Email (e.g. @moe-dl.edu.my for students)"
              className="pl-11 h-12 bg-muted/50 focus:bg-card"
              required
              value={signupEmail}
              onChange={(e) => setSignupEmail(e.target.value)}
              disabled={isSignupLoading}
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="password"
              placeholder="Password"
              className="pl-11 h-12 bg-muted/50 focus:bg-card"
              required
              value={signupPassword}
              onChange={(e) => setSignupPassword(e.target.value)}
              disabled={isSignupLoading}
            />
          </div>
          <div className="flex items-center space-x-2 pt-2">
            <Checkbox id="terms" required/>
            <label htmlFor="terms" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              I agree to the <Link href="#" className="text-primary hover:underline">Terms & Conditions</Link>
            </label>
          </div>
          <Button type="submit" className="w-full h-12 text-base font-bold" disabled={isSignupLoading}>
            {isSignupLoading ? <Loader2 className="animate-spin" /> : <UserPlus />}
            Create Account
          </Button>
        </form>
      </div>
    </div>
  );
}

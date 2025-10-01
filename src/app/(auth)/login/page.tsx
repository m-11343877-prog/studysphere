// src/app/(auth)/login/page.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useTranslation } from "@/hooks/use-translation";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Book, GraduationCap, LaptopCode, CheckCircle, User, Envelope, Lock, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function UnifiedAuthPage() {
  const { t } = useTranslation();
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
    setIsSignupLoading(false);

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
  };


  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-auth-gradient">
      <div className="container flex w-full max-w-5xl min-h-[650px] rounded-2xl overflow-hidden shadow-2xl">
        {/* Welcome Section */}
        <div className="welcome-section hidden md:flex flex-1 flex-col justify-center p-10 text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary to-secondary opacity-90"></div>
            <div className="absolute text-primary/10 -top-10 -left-10 text-[10rem]"><Book /></div>
            <div className="absolute text-primary/10 -bottom-10 -right-10 text-[8rem]"><GraduationCap /></div>
            <div className="absolute text-primary/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12rem]"><LaptopCode /></div>
            
            <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                    <GraduationCap className="text-5xl text-accent" />
                    <h1 className="text-4xl font-bold font-headline">StudySphere</h1>
                </div>
                
                <div className="welcome-content">
                    <h2 className="text-3xl font-semibold mb-4">Welcome to StudySphere</h2>
                    <p className="opacity-90 max-w-prose mb-8">
                        Join our community of learners and educators to expand your knowledge, share insights, and achieve your academic goals.
                    </p>
                    
                    <ul className="space-y-4 text-lg">
                        <li className="flex items-center gap-3"><CheckCircle className="h-6 w-6 text-accent" /> Connect with peers and mentors</li>
                        <li className="flex items-center gap-3"><CheckCircle className="h-6 w-6 text-accent" /> Access curated learning resources</li>
                        <li className="flex items-center gap-3"><CheckCircle className="h-6 w-6 text-accent" /> Track your progress and achievements</li>
                        <li className="flex items-center gap-3"><CheckCircle className="h-6 w-6 text-accent" /> Join engaging discussions</li>
                    </ul>
                </div>
            </div>
        </div>

        {/* Form Section */}
        <div className="form-section flex-1 bg-card p-8 sm:p-10 flex flex-col justify-center">
            <div className="w-full max-w-md mx-auto">
                <div>
                  <h2 className="form-title text-3xl font-bold text-primary mb-2">
                    {activeTab === 'login' ? 'Welcome Back' : 'Create an Account'}
                  </h2>
                  <p className="form-subtitle text-muted-foreground mb-8">
                    {activeTab === 'login' ? 'Sign in to continue your learning journey.' : 'Join our community to get started.'}
                  </p>
                </div>
                
                <div className="flex border-b mb-8">
                    <button 
                        onClick={() => setActiveTab('login')}
                        className={`tab py-3 px-4 font-semibold text-muted-foreground relative transition-colors ${activeTab === 'login' && 'text-primary'}`}
                    >
                        Sign In
                        {activeTab === 'login' && <span className="absolute bottom-[-1px] left-0 w-full h-0.5 bg-primary rounded-t-full"></span>}
                    </button>
                    <button 
                        onClick={() => setActiveTab('signup')}
                        className={`tab py-3 px-4 font-semibold text-muted-foreground relative transition-colors ${activeTab === 'signup' && 'text-primary'}`}
                    >
                        Sign Up
                        {activeTab === 'signup' && <span className="absolute bottom-[-1px] left-0 w-full h-0.5 bg-primary rounded-t-full"></span>}
                    </button>
                </div>
                
                {/* Login Form */}
                <form onSubmit={handleLogin} className={activeTab === 'login' ? 'block' : 'hidden'}>
                    <div className="space-y-5">
                      <div className="relative">
                          <Envelope className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                          <Input
                              id="login-email"
                              type="email"
                              placeholder="Email Address"
                              className="pl-12 h-12"
                              required
                              value={loginEmail}
                              onChange={(e) => setLoginEmail(e.target.value)}
                              disabled={isLoginLoading}
                          />
                      </div>
                      
                      <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                          <Input
                              id="login-password"
                              type="password"
                              placeholder="Password"
                              className="pl-12 h-12"
                              required
                              value={loginPassword}
                              onChange={(e) => setLoginPassword(e.target.value)}
                              disabled={isLoginLoading}
                          />
                      </div>
                    </div>
                    
                    <div className="flex justify-end items-center my-6 text-sm">
                        <Link href="#" className="text-primary hover:underline">
                            Forgot password?
                        </Link>
                    </div>
                    
                    <Button type="submit" className="w-full h-12 text-base" disabled={isLoginLoading}>
                        {isLoginLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <User className="mr-2 h-5 w-5"/>}
                        Sign In
                    </Button>
                </form>
                
                {/* Signup Form */}
                <form onSubmit={handleSignup} className={activeTab === 'signup' ? 'block' : 'hidden'}>
                     <div className="space-y-5">
                      <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                          <Input
                              id="signup-name"
                              type="text"
                              placeholder="Full Name"
                              className="pl-12 h-12"
                              required
                              value={signupName}
                              onChange={(e) => setSignupName(e.target.value)}
                              disabled={isSignupLoading}
                          />
                      </div>
                      <div className="relative">
                          <Envelope className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                          <Input
                              id="signup-email"
                              type="email"
                              placeholder="Email (use @moe-dl.edu.my for students)"
                              className="pl-12 h-12"
                              required
                              value={signupEmail}
                              onChange={(e) => setSignupEmail(e.target.value)}
                              disabled={isSignupLoading}
                          />
                      </div>
                       <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                          <Input
                              id="signup-password"
                              type="password"
                              placeholder="Password"
                              className="pl-12 h-12"
                              required
                              value={signupPassword}
                              onChange={(e) => setSignupPassword(e.target.value)}
                              disabled={isSignupLoading}
                          />
                      </div>
                    </div>
                    
                    <Button type="submit" className="w-full h-12 text-base mt-8" disabled={isSignupLoading}>
                        {isSignupLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <UserPlus className="mr-2 h-5 w-5"/>}
                        Create Account
                    </Button>
                </form>
            </div>
        </div>
      </div>
    </div>
  );
}

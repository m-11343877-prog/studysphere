// src/app/(auth)/login/page.tsx
"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function LoginPage() {
    const [activeTab, setActiveTab] = useState('login');
    const { login, signup } = useAuth();
    const router = useRouter();
    const { toast } = useToast();

    // Login State
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [isLoginLoading, setIsLoginLoading] = useState(false);

    // Signup State
    const [signupName, setSignupName] = useState('');
    const [signupEmail, setSignupEmail] = useState('');
    const [signupPassword, setSignupPassword] = useState('');
    const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
    const [isSignupLoading, setIsSignupLoading] = useState(false);


    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoginLoading(true);
        const { success, error } = await login(loginEmail, loginPassword);
        if (success) {
            toast({ title: "Login Successful!", description: "Redirecting to your dashboard..." });
            router.push("/");
        } else {
            toast({ title: "Login Failed", description: error, variant: "destructive" });
        }
        setIsLoginLoading(false);
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        if (signupPassword !== signupConfirmPassword) {
            toast({ title: "Signup Failed", description: "Passwords do not match.", variant: "destructive" });
            return;
        }

        setIsSignupLoading(true);

        const isTeacher = !signupEmail.endsWith('@moe-dl.edu.my');
        
        const { success, error } = await signup(signupEmail, signupPassword, { 
            name: signupName, 
            // This is a simplified school selection for the new design
            school: isTeacher ? 'SMK (P) Sri Aman' : 'Sekolah Menengah Kebangsaan Cyberjaya',
            role: isTeacher ? 'teacher' : 'student' 
        });

        if (success) {
            toast({ title: "Account Created!", description: "Welcome! Please choose your interests to continue." });
            router.push("/interests");
        } else {
            toast({ title: "Signup Failed", description: error, variant: "destructive" });
        }
        setIsSignupLoading(false);
    };


    return (
        <div className="login-body">
            <div className="login-container">
                {/* Welcome Section */}
                <div className="welcome-section">
                    <div className="floating-icon icon-1">
                        <i className="fas fa-book"></i>
                    </div>
                    <div className="floating-icon icon-2">
                        <i className="fas fa-graduation-cap"></i>
                    </div>
                    <div className="floating-icon icon-3">
                        <i className="fas fa-laptop-code"></i>
                    </div>
                    
                    <div className="logo">
                        <i className="fas fa-graduation-cap floating"></i>
                        <h1>StudySphere</h1>
                    </div>
                    
                    <div className="welcome-content">
                        <h2>Welcome to StudySphere</h2>
                        <p>Join our community of learners and educators to expand your knowledge, share insights, and achieve your academic goals.</p>
                        
                        <ul className="features">
                            <li><i className="fas fa-check-circle"></i> Connect with peers and mentors</li>
                            <li><i className="fas fa-check-circle"></i> Access curated learning resources</li>
                            <li><i className="fas fa-check-circle"></i> Track your progress and achievements</li>
                            <li><i className="fas fa-check-circle"></i> Join engaging discussions</li>
                        </ul>
                    </div>
                </div>

                {/* Form Section */}
                <div className="form-section">
                    <div className="form-container">
                        <h2 className="form-title">{activeTab === 'login' ? 'Welcome Back' : 'Create an Account'}</h2>
                        <p className="form-subtitle">{activeTab === 'login' ? 'Sign in to continue your learning journey' : 'Join our growing community today'}</p>
                        
                        <div className="tabs">
                            <button className={cn("tab-btn", activeTab === 'login' && "active")} onClick={() => setActiveTab('login')}>Sign In</button>
                            <button className={cn("tab-btn", activeTab === 'signup' && "active")} onClick={() => setActiveTab('signup')}>Sign Up</button>
                        </div>
                        
                        {/* Login Form */}
                        <form className={cn("form", activeTab === 'login' && "active")} onSubmit={handleLogin}>
                            <div className="input-group">
                                <i className="fas fa-envelope"></i>
                                <input type="email" placeholder="Email Address" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)} />
                            </div>
                            
                            <div className="input-group">
                                <i className="fas fa-lock"></i>
                                <input type="password" placeholder="Password" required value={loginPassword} onChange={e => setLoginPassword(e.target.value)} />
                            </div>
                            
                            <div className="options">
                                <label className="remember">
                                    <input type="checkbox" /> Remember me
                                </label>
                                <a href="#" className="forgot">Forgot password?</a>
                            </div>
                            
                            <button type="submit" className="btn btn-primary" disabled={isLoginLoading}>
                                {isLoginLoading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-sign-in-alt"></i>}
                                {isLoginLoading ? 'Signing In...' : 'Sign In'}
                            </button>
                            
                            <div className="divider">or continue with</div>
                            
                            <button type="button" className="btn btn-google">
                                <i className="fab fa-google"></i> Google
                            </button>
                        </form>
                        
                        {/* Signup Form */}
                        <form className={cn("form", activeTab === 'signup' && "active")} onSubmit={handleSignup}>
                            <div className="input-group">
                                <i className="fas fa-user"></i>
                                <input type="text" placeholder="Full Name" required value={signupName} onChange={e => setSignupName(e.target.value)} />
                            </div>
                            
                            <div className="input-group">
                                <i className="fas fa-envelope"></i>
                                <input type="email" placeholder="Email Address (MOE for students)" required value={signupEmail} onChange={e => setSignupEmail(e.target.value)} />
                            </div>
                            
                            <div className="input-group">
                                <i className="fas fa-lock"></i>
                                <input type="password" placeholder="Password" required value={signupPassword} onChange={e => setSignupPassword(e.target.value)} />
                            </div>
                            
                            <div className="input-group">
                                <i className="fas fa-lock"></i>
                                <input type="password" placeholder="Confirm Password" required value={signupConfirmPassword} onChange={e => setSignupConfirmPassword(e.target.value)} />
                            </div>
                            
                            <div className="options">
                                <label className="remember">
                                    <input type="checkbox" required /> I agree to the <a href="#" className="forgot">Terms & Conditions</a>
                                </label>
                            </div>
                            
                            <button type="submit" className="btn btn-primary" disabled={isSignupLoading}>
                                {isSignupLoading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-user-plus"></i>}
                                {isSignupLoading ? 'Creating Account...' : 'Create Account'}
                            </button>
                            
                            <div className="divider">or continue with</div>
                            
                            <button type="button" className="btn btn-google">
                                <i className="fab fa-google"></i> Google
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

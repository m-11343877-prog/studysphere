// src/app/(auth)/login/page.tsx
"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/hooks/use-translation";

export default function LoginPage() {
    const [activeTab, setActiveTab] = useState('student');
    const { login, signup } = useAuth();
    const router = useRouter();
    const { toast } = useToast();
    const { t } = useTranslation();

    // Login State
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [isLoginLoading, setIsLoginLoading] = useState(false);

    // Signup State
    const [signupName, setSignupName] = useState('');
    const [signupEmail, setSignupEmail] = useState('');
    const [signupSchool, setSignupSchool] = useState('');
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
            school: signupSchool,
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
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <div className="w-full max-w-md">
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">{t('login.login_button')}</TabsTrigger>
            <TabsTrigger value="signup">{t('login.signup_link')}</TabsTrigger>
          </TabsList>
          
          {/* Login Tab */}
          <TabsContent value="login">
            <Card>
              <CardHeader>
                <CardTitle>{t('login.title')}</CardTitle>
                <CardDescription>{t('login.description')}</CardDescription>
              </CardHeader>
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">{t('login.email_label')}</Label>
                    <Input id="login-email" type="email" placeholder="m@example.com" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center">
                        <Label htmlFor="login-password">{t('login.password_label')}</Label>
                        <Link href="#" className="ml-auto inline-block text-sm underline">
                         {t('login.forgot_password')}
                        </Link>
                    </div>
                    <Input id="login-password" type="password" required value={loginPassword} onChange={e => setLoginPassword(e.target.value)} />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full" disabled={isLoginLoading}>
                     {isLoginLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                     {t('login.login_button')}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
          
          {/* Signup Tab */}
          <TabsContent value="signup">
            <Card>
              <CardHeader>
                <CardTitle>{t('signup.title')}</CardTitle>
                 <CardDescription>
                    {t('signup.description')}
                 </CardDescription>
              </CardHeader>
              <form onSubmit={handleSignup}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="signup-name">{t('signup.full_name_label')}</Label>
                        <Input id="signup-name" placeholder="Abu bin Ahmad" required value={signupName} onChange={e => setSignupName(e.target.value)} />
                    </div>
                   <div className="space-y-2">
                        <Label htmlFor="signup-email">{t('signup.teacher.email_label')}</Label>
                        <Input id="signup-email" type="email" placeholder="email@example.com" required value={signupEmail} onChange={e => setSignupEmail(e.target.value)} />
                        <p className="text-xs text-muted-foreground">{t('signup.student.email_description')}</p>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="signup-school">School Name</Label>
                        <Input id="signup-school" placeholder="e.g. SMK Cyberjaya" required value={signupSchool} onChange={e => setSignupSchool(e.target.value)} />
                    </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">{t('signup.password_label')}</Label>
                    <Input id="signup-password" type="password" required value={signupPassword} onChange={e => setSignupPassword(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-confirm-password">Confirm Password</Label>
                    <Input id="signup-confirm-password" type="password" required value={signupConfirmPassword} onChange={e => setSignupConfirmPassword(e.target.value)} />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full" disabled={isSignupLoading}>
                    {isSignupLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {t('signup.teacher.create_account_button')}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
    );
}

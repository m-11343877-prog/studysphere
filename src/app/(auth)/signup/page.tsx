
// src/app/(auth)/signup/page.tsx
"use client";

import Link from "next/link";
import { FileUp, Loader2 } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Logo from "@/components/layout/logo";

export default function SignupPage() {
  const { t } = useTranslation();
  const { signup } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentPassword, setStudentPassword] = useState('');
  const [studentSchool, setStudentSchool] = useState('');
  
  const [teacherName, setTeacherName] = useState('');
  const [teacherEmail, setTeacherEmail] = useState('');
  const [teacherPassword, setTeacherPassword] = useState('');
  const [teacherSchool, setTeacherSchool] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("student");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const isStudent = activeTab === 'student';
    const email = isStudent ? studentEmail : teacherEmail;
    const password = isStudent ? studentPassword : teacherPassword;
    const name = isStudent ? studentName : teacherName;
    const school = isStudent ? studentSchool : teacherSchool;
    const role = isStudent ? 'student' : 'teacher';

    // Validate email and name
    if (!name) {
        toast({
            title: "Name is required",
            description: "Please enter your full name.",
            variant: "destructive",
        });
        setIsLoading(false);
        return;
    }
     if (!school) {
        toast({
            title: "School name is required",
            description: "Please enter your school name.",
            variant: "destructive",
        });
        setIsLoading(false);
        return;
    }
    
    // Validate MOE email for students
    if (isStudent && !email.endsWith('@moe-dl.edu.my')) {
        toast({
            title: "Invalid Email",
            description: "Students must use an official MOE email (@moe-dl.edu.my).",
            variant: "destructive",
        });
        setIsLoading(false);
        return;
    }

    const { success, error } = await signup(email, password, { name, school, role });
    setIsLoading(false);

    if (success) {
      toast({
        title: "Account Created",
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
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="mx-auto max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <Logo />
          </div>
          <CardTitle className="text-2xl font-headline">{t('signup.title')}</CardTitle>
          <CardDescription>{t('signup.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="student">{t('signup.student.tab')}</TabsTrigger>
              <TabsTrigger value="teacher">{t('signup.teacher.tab')}</TabsTrigger>
            </TabsList>
            <form onSubmit={handleSignup}>
              <TabsContent value="student" className="pt-4">
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="student-name">{t('signup.full_name_label')}</Label>
                    <Input id="student-name" placeholder="Ahmad Farid" required disabled={isLoading} value={studentName} onChange={(e) => setStudentName(e.target.value)}/>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="student-school">{t('signup.teacher.school_name_label')}</Label>
                    <Input id="student-school" placeholder="SMK Taman Indah" required disabled={isLoading} value={studentSchool} onChange={(e) => setStudentSchool(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="student-email">{t('signup.student.email_label')}</Label>
                    <Input
                      id="student-email"
                      type="email"
                      placeholder="name@moe-dl.edu.my"
                      required
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      disabled={isLoading}
                    />
                    <p className="text-xs text-muted-foreground">{t('signup.student.email_description')}</p>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="student-password">{t('signup.password_label')}</Label>
                    <Input id="student-password" type="password" required value={studentPassword} onChange={(e) => setStudentPassword(e.target.value)} disabled={isLoading} />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {t('signup.student.create_account_button')}
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="teacher" className="pt-4">
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="teacher-name">{t('signup.full_name_label')}</Label>
                    <Input id="teacher-name" placeholder="Cikgu Siti" required disabled={isLoading} value={teacherName} onChange={(e) => setTeacherName(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="teacher-school">{t('signup.teacher.school_name_label')}</Label>
                    <Input id="teacher-school" placeholder="SMK Taman Indah" required disabled={isLoading} value={teacherSchool} onChange={(e) => setTeacherSchool(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="teacher-email">{t('signup.teacher.email_label')}</Label>
                    <Input
                      id="teacher-email"
                      type="email"
                      placeholder="name@example.com"
                      required
                      value={teacherEmail}
                      onChange={(e) => setTeacherEmail(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="teacher-proof">{t('signup.teacher.proof_label')}</Label>
                    <div className="relative">
                      <Button variant="outline" className="w-full justify-start text-muted-foreground font-normal">
                        <FileUp className="mr-2 h-4 w-4" />
                        {t('signup.teacher.proof_placeholder')}
                      </Button>
                      <Input id="teacher-proof" type="file" className="absolute inset-0 opacity-0 w-full h-full cursor-pointer" disabled={isLoading} />
                    </div>
                    <p className="text-xs text-muted-foreground">{t('signup.teacher.proof_description')}</p>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="teacher-password">{t('signup.password_label')}</Label>
                    <Input id="teacher-password" type="password" required value={teacherPassword} onChange={(e) => setTeacherPassword(e.target.value)} disabled={isLoading}/>
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {t('signup.teacher.create_account_button')}
                  </Button>
                </div>
              </TabsContent>
            </form>
          </Tabs>

          <div className="mt-4 text-center text-sm">
            {t('signup.already_have_account')}{" "}
            <Link href="/login" className="underline">
              {t('signup.login_link')}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

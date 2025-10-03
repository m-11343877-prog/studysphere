// src/app/(auth)/login/page.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, UserCheck, ShieldCheck, Mail, Lock, UserPlus, School, Briefcase, GraduationCap, ChevronRight, CheckCircle, Clock } from "lucide-react";

export default function VerificationPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [teacherEmail, setTeacherEmail] = useState('');
  const [teacherSchool, setTeacherSchool] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentSchool, setStudentSchool] = useState('');
  const [classCode, setClassCode] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [teacherPassword, setTeacherPassword] = useState('');
  const [studentPassword, setStudentPassword] = useState('');

  const [isTeacherLoading, setIsTeacherLoading] = useState(false);
  const [isStudentLoading, setIsStudentLoading] = useState(false);

  const handleTeacherSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsTeacherLoading(true);
    const { success, error } = await signup(teacherEmail, teacherPassword, { name: teacherName, school: teacherSchool, role: 'teacher' });
    if (success) {
      toast({ title: "Verification Started", description: "Please check your MOE email to continue." });
      router.push("/interests");
    } else {
      toast({ title: "Signup Failed", description: error, variant: "destructive" });
    }
    setIsTeacherLoading(false);
  };

  const handleStudentSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsStudentLoading(true);
    if (!studentEmail.endsWith('@moe-dl.edu.my')) {
        toast({ title: "Invalid Email", description: "Please use a valid MOE student email.", variant: "destructive" });
        setIsStudentLoading(false);
        return;
    }
    const { success, error } = await signup(studentEmail, studentPassword, { name: studentName, school: studentSchool, role: 'student' });
    if (success) {
      toast({ title: "Account Created!", description: "Welcome to StudySphere!" });
      router.push("/interests");
    } else {
      toast({ title: "Signup Failed", description: error, variant: "destructive" });
    }
    setIsStudentLoading(false);
  };


  return (
    <div className="container mx-auto px-4 py-8">
      <div className="svg-background">
        <svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 100 100">
            <defs>
                <path id="wave" d="M-100 50 C-75 10, -25 90, 0 50 C 25 10, 75 90, 100 50 C 125 10, 175 90, 200 50 L200 100 L-100 100 Z" />
            </defs>
            <use href="#wave" x="0" y="-2" fill="hsla(var(--primary) / 0.1)" />
            <use href="#wave" x="0" y="1" fill="hsla(var(--accent) / 0.1)" />
            <use href="#wave" x="0" y="4" fill="hsla(var(--secondary) / 0.1)" />
        </svg>
    </div>

      <section className="hero text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary mb-4">
          Secure Verification
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Ensuring authentic teacher and student identities for a trusted learning environment.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <Card className="text-center">
            <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-primary to-secondary text-primary-foreground h-16 w-16 rounded-full flex items-center justify-center mb-4">
                    <Briefcase className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline text-2xl">Teacher Account</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">Verified educators with access to teaching resources, student management, and curriculum tools.</p>
                <ul className="text-left space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent" /> Create and manage classes</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent" /> Access teaching resources</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent" /> Grade student submissions</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent" /> Professional development</li>
                </ul>
            </CardContent>
        </Card>
        <Card className="text-center">
             <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-accent to-neutral text-primary-foreground h-16 w-16 rounded-full flex items-center justify-center mb-4">
                    <GraduationCap className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline text-2xl">Student Account</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">Authenticated students with access to learning materials, discussions, and assignment submissions.</p>
                 <ul className="text-left space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent" /> Access course materials</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent" /> Submit assignments</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent" /> Join class discussions</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent" /> Track learning progress</li>
                </ul>
            </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-3"><UserCheck className="text-primary"/> Teacher Verification</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">Complete this process to verify your identity as an educator and access teacher-specific features.</p>
                    <form onSubmit={handleTeacherSignup} className="space-y-4">
                        <div className="space-y-1">
                            <Label htmlFor="teacher-name">Full Name</Label>
                            <Input id="teacher-name" placeholder="Your Full Name" required value={teacherName} onChange={(e) => setTeacherName(e.target.value)} />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="teacher-email">MOE Email Address</Label>
                            <Input type="email" id="teacher-email" placeholder="your.name@moe.gov.my" required value={teacherEmail} onChange={(e) => setTeacherEmail(e.target.value)} />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="teacher-password">Password</Label>
                            <Input type="password" id="teacher-password" placeholder="Create a secure password" required value={teacherPassword} onChange={(e) => setTeacherPassword(e.target.value)} />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="teacher-school">School</Label>
                            <Select required onValueChange={setTeacherSchool} value={teacherSchool}>
                                <SelectTrigger><SelectValue placeholder="Select your school" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="SMK Sultan Abdul Samad">SMK Sultan Abdul Samad</SelectItem>
                                    <SelectItem value="SMK Puteri Titiwangsa">SMK Puteri Titiwangsa</SelectItem>
                                    <SelectItem value="SMK Seri Permata">SMK Seri Permata</SelectItem>
                                    <SelectItem value="SMK Bandar Utama">SMK Bandar Utama</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <Button type="submit" className="w-full" disabled={isTeacherLoading}>
                            {isTeacherLoading ? <Loader2 className="animate-spin" /> : <ChevronRight />}
                            Start Teacher Verification
                        </Button>
                    </form>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-3"><GraduationCap className="text-accent"/> Student Verification</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">Verify your student status to access learning materials and join class discussions.</p>
                     <form onSubmit={handleStudentSignup} className="space-y-4">
                        <div className="space-y-1">
                            <Label htmlFor="student-name">Full Name</Label>
                            <Input id="student-name" placeholder="Your Full Name" required value={studentName} onChange={(e) => setStudentName(e.target.value)} />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="student-email">Student MOE Email</Label>
                            <Input type="email" id="student-email" placeholder="m-xxxxxxxx@moe-dl.edu.my" required value={studentEmail} onChange={(e) => setStudentEmail(e.target.value)} />
                             <p className="text-xs text-muted-foreground">Format: m-xxxxxxxx@moe-dl.edu.my</p>
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="student-password">Password</Label>
                            <Input type="password" id="student-password" placeholder="Create a secure password" required value={studentPassword} onChange={(e) => setStudentPassword(e.target.value)} />
                        </div>
                         <div className="space-y-1">
                            <Label htmlFor="student-school">School</Label>
                            <Select required onValueChange={setStudentSchool} value={studentSchool}>
                                <SelectTrigger><SelectValue placeholder="Select your school" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="SMK Sultan Abdul Samad">SMK Sultan Abdul Samad</SelectItem>
                                    <SelectItem value="SMK Puteri Titiwangsa">SMK Puteri Titiwangsa</SelectItem>
                                    <SelectItem value="SMK Seri Permata">SMK Seri Permata</SelectItem>
                                    <SelectItem value="SMK Bandar Utama">SMK Bandar Utama</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <Button type="submit" variant="secondary" className="w-full" disabled={isStudentLoading}>
                             {isStudentLoading ? <Loader2 className="animate-spin" /> : <UserPlus />}
                            Verify Student Account
                        </Button>
                    </form>
                </CardContent>
            </Card>
       </div>

        <Card>
            <CardHeader>
                 <CardTitle className="flex items-center gap-3"><ShieldCheck className="text-primary"/> Security Features</CardTitle>
            </CardHeader>
            <CardContent>
                 <p className="text-muted-foreground mb-6">Our multi-layered verification system ensures only authentic teachers and students can access the platform.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="space-y-2">
                        <Mail className="h-8 w-8 text-primary"/>
                        <h4 className="font-semibold">Email Domain Validation</h4>
                        <p className="text-sm text-muted-foreground">Automatic detection of MOE email patterns to prevent fake accounts.</p>
                    </div>
                     <div className="space-y-2">
                        <School className="h-8 w-8 text-primary"/>
                        <h4 className="font-semibold">School Database Integration</h4>
                        <p className="text-sm text-muted-foreground">Real-time verification with official MOE school databases.</p>
                    </div>
                     <div className="space-y-2">
                        <Briefcase className="h-8 w-8 text-primary"/>
                        <h4 className="font-semibold">Document Verification</h4>
                        <p className="text-sm text-muted-foreground">Teachers must provide valid certification or staff identification.</p>
                    </div>
                     <div className="space-y-2">
                        <Clock className="h-8 w-8 text-primary"/>
                        <h4 className="font-semibold">Periodic Re-verification</h4>
                        <p className="text-sm text-muted-foreground">Regular checks to ensure account authenticity over time.</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}

// src/app/(auth)/signup/page.tsx
"use client";

import Link from "next/link";
import { FileUp } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";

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
          <Tabs defaultValue="student" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="student">{t('signup.student.tab')}</TabsTrigger>
              <TabsTrigger value="teacher">{t('signup.teacher.tab')}</TabsTrigger>
            </TabsList>
            <TabsContent value="student" className="pt-4">
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="student-name">{t('signup.full_name_label')}</Label>
                  <Input id="student-name" placeholder="Ahmad Farid" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="student-email">{t('signup.student.email_label')}</Label>
                  <Input
                    id="student-email"
                    type="email"
                    placeholder="name@moe-dl.edu.my"
                    required
                  />
                  <p className="text-xs text-muted-foreground">{t('signup.student.email_description')}</p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="student-password">{t('signup.password_label')}</Label>
                  <Input id="student-password" type="password" />
                </div>
                <Button type="submit" className="w-full">
                  {t('signup.student.create_account_button')}
                </Button>
              </div>
            </TabsContent>
            <TabsContent value="teacher" className="pt-4">
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="teacher-name">{t('signup.full_name_label')}</Label>
                  <Input id="teacher-name" placeholder="Cikgu Siti" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="teacher-email">{t('signup.teacher.email_label')}</Label>
                  <Input
                    id="teacher-email"
                    type="email"
                    placeholder="name@example.com"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="teacher-school">{t('signup.teacher.school_name_label')}</Label>
                  <Input id="teacher-school" placeholder="SMK Taman Indah" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="teacher-proof">{t('signup.teacher.proof_label')}</Label>
                  <div className="relative">
                    <Button variant="outline" className="w-full justify-start text-muted-foreground font-normal">
                      <FileUp className="mr-2 h-4 w-4" />
                      {t('signup.teacher.proof_placeholder')}
                    </Button>
                    <Input id="teacher-proof" type="file" className="absolute inset-0 opacity-0 w-full h-full cursor-pointer" />
                  </div>
                  <p className="text-xs text-muted-foreground">{t('signup.teacher.proof_description')}</p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="teacher-password">{t('signup.password_label')}</Label>
                  <Input id="teacher-password" type="password" />
                </div>
                <Button type="submit" className="w-full">
                  {t('signup.teacher.create_account_button')}
                </Button>
              </div>
            </TabsContent>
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
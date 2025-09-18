import Link from "next/link"
import { FileUp } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Logo from "@/components/layout/logo"

export default function SignupPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="mx-auto max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <Logo />
          </div>
          <CardTitle className="text-2xl font-headline">Join the Community</CardTitle>
          <CardDescription>
            Choose your role to get started
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="student" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="student">I'm a Student</TabsTrigger>
              <TabsTrigger value="teacher">I'm a Teacher</TabsTrigger>
            </TabsList>
            <TabsContent value="student" className="pt-4">
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="student-name">Full Name</Label>
                  <Input id="student-name" placeholder="Ahmad Farid" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="student-email">MOE Email</Label>
                  <Input
                    id="student-email"
                    type="email"
                    placeholder="name@moe-dl.edu.my"
                    required
                  />
                  <p className="text-xs text-muted-foreground">Please use your official Malaysian Ministry of Education email.</p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="student-password">Password</Label>
                  <Input id="student-password" type="password" />
                </div>
                <Button type="submit" className="w-full">
                  Create Student Account
                </Button>
              </div>
            </TabsContent>
            <TabsContent value="teacher" className="pt-4">
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="teacher-name">Full Name</Label>
                  <Input id="teacher-name" placeholder="Cikgu Siti" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="teacher-email">Email</Label>
                  <Input
                    id="teacher-email"
                    type="email"
                    placeholder="name@example.com"
                    required
                  />
                </div>
                 <div className="grid gap-2">
                  <Label htmlFor="teacher-school">School Name</Label>
                  <Input id="teacher-school" placeholder="SMK Taman Indah" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="teacher-proof">Proof of Employment</Label>
                  <div className="relative">
                    <Button variant="outline" className="w-full justify-start text-muted-foreground font-normal">
                      <FileUp className="mr-2 h-4 w-4" />
                      Upload a document...
                    </Button>
                    <Input id="teacher-proof" type="file" className="absolute inset-0 opacity-0 w-full h-full cursor-pointer" />
                  </div>
                  <p className="text-xs text-muted-foreground">Please upload a document for verification (e.g., offer letter). Your account will be pending approval for up to 30 days.</p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="teacher-password">Password</Label>
                  <Input id="teacher-password" type="password" />
                </div>
                <Button type="submit" className="w-full">
                  Create Teacher Account
                </Button>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="underline">
              Log in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

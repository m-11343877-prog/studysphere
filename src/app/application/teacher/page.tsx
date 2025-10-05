// src/app/application/teacher/page.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import { submitTeacherApplicationAction } from "@/app/actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useState } from "react";

const applicationSchema = z.object({
  school: z.string().min(3, { message: "School name must be at least 3 characters." }),
  yearsOfExperience: z.coerce.number().min(0, { message: "Years of experience cannot be negative." }),
});

export default function TeacherApplicationPage() {
  const router = useRouter();
  const { user, isLoggedIn } = useAuth();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof applicationSchema>>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      school: "",
      yearsOfExperience: 0,
    },
  });

  if (!isLoggedIn || !user) {
    router.push('/login');
    return null;
  }

  const onSubmit = async (values: z.infer<typeof applicationSchema>) => {
    setIsSubmitting(true);
    try {
      await submitTeacherApplicationAction({ ...values, userId: user.id });
      toast({
        title: "Application Submitted",
        description: "Your application to become a teacher has been submitted for review.",
      });
      router.push(`/profile/${user.id}`);
    } catch (error: any) {
      toast({
        title: "Submission Failed",
        description: error.message || "There was an error submitting your application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Teacher Application</CardTitle>
          <CardDescription>
            Complete this form to apply for a teacher role. Your application will be reviewed by an administrator.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="school"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current or Previous School</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., SMK Taman Indah" {...field} />
                    </FormControl>
                    <FormDescription>
                      Please enter the name of the school you are associated with.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="yearsOfExperience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Years of Experience</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 5" {...field} />
                    </FormControl>
                    <FormDescription>
                      Enter your total years of teaching experience.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Apply as Teacher
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

// src/components/content-moderation-form.tsx
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Sparkles, AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  moderateContent,
  type ModerateContentOutput,
} from "@/ai/flows/content-moderation-flow";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "./ui/card";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { submitPost } from "@/app/actions";
import { useTranslation } from "@/hooks/use-translation";
import { useAuth } from "@/contexts/auth-context";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  subject: z.string().min(1, "Please select a subject."),
  gradeLevel: z.string().min(1, "Please select a grade level."),
  type: z.enum(["method", "knowledge"]),
  content: z.string().min(50, "Content must be at least 50 characters."),
});

export default function ContentModerationForm() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [moderationResult, setModerationResult] =
    useState<ModerateContentOutput | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      subject: "",
      gradeLevel: "",
      type: "knowledge",
      content: "",
    },
  });

  const handleCheckContent = async () => {
    const content = form.getValues("content");
    if (content.length < 50) {
      form.setError("content", {
        message: "Content must be at least 50 characters to check.",
      });
      return;
    }
    setIsChecking(true);
    setModerationResult(null);
    try {
      const result = await moderateContent({ content });
      setModerationResult(result);
    } catch (error) {
      console.error("Moderation failed:", error);
      toast({
        title: t('share_form.toast.check_error.title'),
        description: t('share_form.toast.check_error.description'),
        variant: "destructive",
      });
    } finally {
      setIsChecking(false);
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!user) {
        toast({ title: "You must be logged in to post.", variant: "destructive" });
        return;
    }
     if (user.role !== 'teacher') {
      toast({ title: "Permission Denied", description: "Only teachers can post contributions.", variant: "destructive" });
      return;
    }
    if (!moderationResult) {
      toast({
        title: t('share_form.toast.not_checked.title'),
        description: t('share_form.toast.not_checked.description'),
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    try {
      // The server action will now handle redirection
      await submitPost({ ...values, authorId: user.id });
      toast({
        title: t('share_form.toast.success.title'),
        description: t('share_form.toast.success.description'),
      });
    } catch (error) {
       toast({
        title: t('share_form.toast.submit_error.title'),
        description: t('share_form.toast.submit_error.description'),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) {
    return (
        <Card>
            <CardContent className="p-6 text-center">
                <p>Please log in to share your contributions.</p>
            </CardContent>
        </Card>
    )
  }
  
  if (user.role === 'student') {
    return (
        <Card>
            <CardContent className="p-6 text-center">
                <h3 className="font-semibold text-lg">Feature Not Available</h3>
                <p className="text-muted-foreground mt-2">We're sorry, but only teachers are able to post new contributions at this time.</p>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('share_form.title_label')}</FormLabel>
                  <FormControl>
                    <Input placeholder={t('share_form.title_placeholder')} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('share_form.subject_label')}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('share_form.subject_placeholder')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="mathematics">{t('share_form.subjects.mathematics')}</SelectItem>
                        <SelectItem value="science">{t('share_form.subjects.science')}</SelectItem>
                        <SelectItem value="history">{t('share_form.subjects.history')}</SelectItem>
                        <SelectItem value="language">{t('share_form.subjects.language')}</SelectItem>
                        <SelectItem value="other">{t('share_form.subjects.other')}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="gradeLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('share_form.grade_label')}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('share_form.grade_placeholder')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="form1">{t('share_form.grades.form1')}</SelectItem>
                        <SelectItem value="form2">{t('share_form.grades.form2')}</SelectItem>
                        <SelectItem value="form3">{t('share_form.grades.form3')}</SelectItem>
                        <SelectItem value="form4">{t('share_form.grades.form4')}</SelectItem>
                        <SelectItem value="form5">{t('share_form.grades.form5')}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('share_form.type_label')}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('share_form.type_placeholder')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="knowledge">{t('share_form.types.knowledge')}</SelectItem>
                        <SelectItem value="method">{t('share_form.types.method')}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('share_form.content_label')}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t('share_form.content_placeholder')}
                      className="min-h-[200px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {moderationResult && (
              <Alert variant={moderationResult.isSensitive || moderationResult.isIncorrect ? "destructive" : "default"}>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>
                  {moderationResult.isSensitive || moderationResult.isIncorrect ? t('share_form.moderation.issues_title') : t('share_form.moderation.looks_good_title')}
                </AlertTitle>
                <AlertDescription>
                  {moderationResult.isSensitive && <p><strong>{t('share_form.moderation.sensitive_label')}:</strong> {moderationResult.sensitiveReason}</p>}
                  {moderationResult.isIncorrect && <p><strong>{t('share_form.moderation.inaccuracy_label')}:</strong> {moderationResult.incorrectReason}</p>}
                  {!moderationResult.isSensitive && !moderationResult.isIncorrect && <p>{t('share_form.moderation.looks_good_description')}</p>}
                   {(moderationResult.isSensitive || moderationResult.isIncorrect) && <p className="mt-2 text-xs">{t('share_form.moderation.review_feedback')}</p>}
                </AlertDescription>
              </Alert>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                type="button"
                onClick={handleCheckContent}
                disabled={isChecking}
                variant="outline"
                className="w-full sm:w-auto"
              >
                {isChecking ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                {t('share_form.check_content_button')}
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || !moderationResult}
                className="w-full sm:w-auto"
              >
                 {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {t('share_form.submit_post_button')}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

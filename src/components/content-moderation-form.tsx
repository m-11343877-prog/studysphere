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

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  subject: z.string().min(1, "Please select a subject."),
  gradeLevel: z.string().min(1, "Please select a grade level."),
  type: z.enum(["method", "knowledge"]),
  content: z.string().min(50, "Content must be at least 50 characters."),
});

export default function ContentModerationForm() {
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
        title: "Error",
        description: "Failed to check content. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsChecking(false);
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!moderationResult) {
      toast({
        title: "Please check your content",
        description: "You must check your content with our AI assistant before submitting.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    try {
      await submitPost(values);
      toast({
        title: "Success!",
        description: "Your post has been submitted successfully.",
      });
      form.reset();
      setModerationResult(null);
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your post. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Fun Ways to Teach Algebra" {...field} />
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
                    <FormLabel>Subject</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a subject" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="mathematics">Mathematics</SelectItem>
                        <SelectItem value="science">Science</SelectItem>
                        <SelectItem value="history">History</SelectItem>
                        <SelectItem value="language">Language</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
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
                    <FormLabel>Grade/Form</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="form1">Form 1</SelectItem>
                        <SelectItem value="form2">Form 2</SelectItem>
                        <SelectItem value="form3">Form 3</SelectItem>
                        <SelectItem value="form4">Form 4</SelectItem>
                        <SelectItem value="form5">Form 5</SelectItem>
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
                    <FormLabel>Content Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="knowledge">Knowledge</SelectItem>
                        <SelectItem value="method">Teaching Method</SelectItem>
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
                  <FormLabel>Content</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Share your detailed knowledge or teaching method here..."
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
                  {moderationResult.isSensitive || moderationResult.isIncorrect ? "Potential Issues Found" : "Content Looks Good!"}
                </AlertTitle>
                <AlertDescription>
                  {moderationResult.isSensitive && <p><strong>Sensitive Content:</strong> {moderationResult.sensitiveReason}</p>}
                  {moderationResult.isIncorrect && <p><strong>Potential Inaccuracy:</strong> {moderationResult.incorrectReason}</p>}
                  {!moderationResult.isSensitive && !moderationResult.isIncorrect && <p>Our AI assistant didn't find any issues. You can now submit your post.</p>}
                   {(moderationResult.isSensitive || moderationResult.isIncorrect) && <p className="mt-2 text-xs">Please review the feedback and edit your content. You can still submit, but reviewed content is prioritized.</p>}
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
                Check Content
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || !moderationResult}
                className="w-full sm:w-auto"
              >
                 {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit Post
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

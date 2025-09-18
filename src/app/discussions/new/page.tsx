import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChevronLeft } from 'lucide-react';

export default function NewDiscussionPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6">
            <Button variant="ghost" asChild>
            <Link href="/discussions">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Cancel
            </Link>
            </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Start a New Discussion</CardTitle>
          <CardDescription>
            Share your question or topic with the community.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Discussion Title</Label>
              <Input id="title" placeholder="e.g., How to prepare for the SPM English exam?" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                 <Select>
                    <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="spm-prep">SPM Prep</SelectItem>
                        <SelectItem value="resource-sharing">Resource Sharing</SelectItem>
                        <SelectItem value="activities-events">Activities & Events</SelectItem>
                        <SelectItem value="general">General</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Your Message</Label>
              <Textarea id="message" placeholder="Write your message here. You can include details, context, or ask specific questions." className="min-h-[150px]" />
            </div>
            <div className="flex justify-end">
              <Button type="submit">Start Discussion</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

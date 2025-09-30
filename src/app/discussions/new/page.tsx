// src/app/discussions/new/page.tsx
"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/hooks/use-toast';
import { createDiscussionAction } from '@/app/actions';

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
import { ChevronLeft, Loader2 } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

export default function NewDiscussionPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
        toast({ title: "You must be logged in to start a discussion.", variant: "destructive" });
        return;
    }
    if (!title || !category || !message) {
        toast({ title: "All fields are required.", variant: "destructive" });
        return;
    }

    setIsLoading(true);
    try {
        const newDiscussionId = await createDiscussionAction({
            title,
            category,
            message,
            authorId: user.id
        });
        toast({ title: "Success!", description: "Your discussion has been started." });
        router.push(`/discussions/${newDiscussionId}`);
    } catch (error) {
        toast({ title: "Error", description: "Failed to start a new discussion. Please try again.", variant: "destructive" });
        setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6">
            <Button variant="ghost" asChild>
            <Link href="/discussions">
                <ChevronLeft className="mr-2 h-4 w-4" />
                {t('new_discussion.cancel_button')}
            </Link>
            </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">{t('new_discussion.title')}</CardTitle>
          <CardDescription>
            {t('new_discussion.description')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">{t('new_discussion.discussion_title_label')}</Label>
              <Input 
                id="title" 
                placeholder={t('new_discussion.discussion_title_placeholder')}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
                <Label htmlFor="category">{t('new_discussion.category_label')}</Label>
                 <Select onValueChange={setCategory} value={category} disabled={isLoading}>
                    <SelectTrigger id="category">
                    <SelectValue placeholder={t('new_discussion.category_placeholder')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="spm-prep">{t('discussions.category_spm_prep')}</SelectItem>
                        <SelectItem value="resource-sharing">{t('discussions.category_resource_sharing')}</SelectItem>
                        <SelectItem value="activities-events">{t('discussions.category_activities_events')}</SelectItem>
                        <SelectItem value="general">{t('discussions.category_general')}</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">{t('new_discussion.message_label')}</Label>
              <Textarea 
                id="message" 
                placeholder={t('new_discussion.message_placeholder')} 
                className="min-h-[150px]"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {t('new_discussion.start_button')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

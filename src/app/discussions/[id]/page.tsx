// src/app/discussions/[id]/page.tsx
"use client";

import * as React from 'react';
import { getDiscussion } from '@/lib/firestore-service';
import { notFound, useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import type { Discussion, DiscussionMessage } from '@/lib/types';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/hooks/use-toast';
import { createReplyAction } from '@/app/actions';
import { Card, CardContent } from '@/components/ui/card';
import { formatDistanceToNow } from 'date-fns';

export default function DiscussionDetailPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const { user, isLoggedIn } = useAuth();
  const { toast } = useToast();
  
  const [discussion, setDiscussion] = React.useState<Discussion | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [reply, setReply] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const fetchDiscussion = React.useCallback(async () => {
    setLoading(true);
    const fetchedDiscussion = await getDiscussion(id);
    if (fetchedDiscussion) {
        setDiscussion(fetchedDiscussion);
    } else {
        notFound();
    }
    setLoading(false);
  }, [id]);

  React.useEffect(() => {
    if (!id) return;
    fetchDiscussion();
  }, [id, fetchDiscussion]);

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn || !user) {
      toast({ title: "Please log in to reply.", variant: "destructive" });
      return;
    }
    if (!reply.trim()) {
      toast({ title: "Reply cannot be empty.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    try {
      await createReplyAction({
        discussionId: id,
        text: reply,
        authorId: user.id,
      });
      setReply('');
      toast({ title: "Reply posted successfully!" });
      // Re-fetch discussion to show the new reply
      await fetchDiscussion();
    } catch (error) {
      toast({ title: "Failed to post reply.", description: "Please try again.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return '';
    return formatDistanceToNow(new Date(dateString), { addSuffix: true });
  }

  if (loading || !discussion) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }
  
  const originalPost: DiscussionMessage | undefined = discussion.messages[0];
  const replies: DiscussionMessage[] = discussion.messages.slice(1);


  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6">
        <Button variant="ghost" asChild>
          <Link href="/discussions">
            <ChevronLeft className="mr-2 h-4 w-4" />
            {t('discussion_detail.back_button')}
          </Link>
        </Button>
      </div>

      <div className="space-y-6">
        <header className="space-y-2">
           <Badge variant="secondary">{discussion.category}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-primary">
            {discussion.title}
          </h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{t('discussion_detail.started_by')}</span>
            <Link href={`/profile/${discussion.author.id}`} className="flex items-center gap-2 hover:underline">
                <Avatar className="h-6 w-6">
                <AvatarImage src={discussion.author.avatarUrl} alt={discussion.author.name} />
                <AvatarFallback>{discussion.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-medium text-foreground">{discussion.author.name}</span>
            </Link>
             <Badge variant="outline" className="text-xs capitalize">{discussion.author.role}</Badge>
            <span>{t('discussion_detail.on')} {formatDate(discussion.createdAt as string)}</span>
          </div>
        </header>
        
        {originalPost && (
            <Card className="bg-muted/30 border-primary/20">
                <CardContent className="p-6">
                    <div className="flex gap-4">
                        <Link href={`/profile/${originalPost.author.id}`}>
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={originalPost.author.avatarUrl} alt={originalPost.author.name} />
                                <AvatarFallback>{originalPost.author.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        </Link>
                        <div className="flex-1">
                            <div className="flex items-baseline gap-2">
                            <Link href={`/profile/${originalPost.author.id}`} className="font-semibold hover:underline">{originalPost.author.name}</Link>
                            <Badge variant="outline" className="text-xs capitalize">{originalPost.author.role}</Badge>
                            <p className="text-xs text-muted-foreground">{formatDate(originalPost.createdAt as string)}</p>
                            </div>
                            <div className="prose prose-sm max-w-none text-foreground/90 mt-2">
                                <p>{originalPost.text}</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        )}
        
        <Separator />
        
        <div className="space-y-8">
           {replies.length > 0 && (
                <h3 className="text-xl font-semibold -mb-4">Replies ({replies.length})</h3>
            )}
          {replies.map((message) => (
            <div key={message.id} className="flex gap-4">
              <Link href={`/profile/${message.author.id}`}>
                <Avatar className="h-10 w-10">
                  <AvatarImage src={message.author.avatarUrl} alt={message.author.name} />
                  <AvatarFallback>{message.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </Link>
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                   <Link href={`/profile/${message.author.id}`} className="font-semibold hover:underline">{message.author.name}</Link>
                   <Badge variant="outline" className="text-xs capitalize">{message.author.role}</Badge>
                  <p className="text-xs text-muted-foreground">{formatDate(message.createdAt as string)}</p>
                </div>
                <div className="prose prose-sm max-w-none text-foreground/90 mt-1">
                    <p>{message.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Separator />

        {isLoggedIn && user && (
            <div className="pt-6">
                <h3 className="text-xl font-semibold mb-4">{t('discussion_detail.post_reply_title')}</h3>
                <form onSubmit={handleReplySubmit} className="flex gap-4">
                    <Avatar>
                        <AvatarImage src={user.avatarUrl} alt={user.displayName} />
                        <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                        <Textarea 
                          placeholder={t('discussion_detail.reply_placeholder')} 
                          className="min-h-[120px]"
                          value={reply}
                          onChange={(e) => setReply(e.target.value)}
                          disabled={isSubmitting}
                        />
                        <div className="flex justify-end">
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {t('discussion_detail.post_reply_button')}
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
        )}
      </div>
    </div>
  );
}

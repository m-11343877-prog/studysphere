// src/app/discussions/[id]/page.tsx
"use client";

import * as React from 'react';
import { getDiscussion } from '@/lib/firestore-service';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import type { Discussion } from '@/lib/types';

export default function DiscussionDetailPage({ params }: { params: { id: string } }) {
  const { t } = useTranslation();
  const { id } = React.use(params);
  const [discussion, setDiscussion] = React.useState<Discussion | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (!id) return;
    const fetchDiscussion = async () => {
        setLoading(true);
        const fetchedDiscussion = await getDiscussion(id);
        if (fetchedDiscussion) {
            setDiscussion(fetchedDiscussion);
        } else {
            notFound();
        }
        setLoading(false);
    };
    fetchDiscussion();
  }, [id]);


  if (loading || !discussion) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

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
            <Avatar className="h-6 w-6">
              <AvatarImage src={discussion.author.avatarUrl} alt={discussion.author.name} />
              <AvatarFallback>{discussion.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-medium text-foreground">{discussion.author.name}</span>
            <span>{t('discussion_detail.on')} {discussion.createdAt as string}</span>
          </div>
        </header>
        
        <Separator />
        
        <div className="space-y-8">
          {discussion.messages.map((message) => (
            <div key={message.id} className="flex gap-4">
              <Avatar className="h-10 w-10">
                <AvatarImage src={message.author.avatarUrl} alt={message.author.name} />
                <AvatarFallback>{message.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <p className="font-semibold">{message.author.name}</p>
                  <p className="text-xs text-muted-foreground">{message.createdAt as string}</p>
                </div>
                <div className="prose prose-sm max-w-none text-foreground/90 mt-1">
                    <p>{message.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Separator />

        <div className="pt-6">
            <h3 className="text-xl font-semibold mb-4">{t('discussion_detail.post_reply_title')}</h3>
            <div className="flex gap-4">
            <Avatar>
                <AvatarImage src="https://picsum.photos/seed/currentUser/200/200" alt="Current User" />
                <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-2">
                <Textarea placeholder={t('discussion_detail.reply_placeholder')} className="min-h-[120px]" />
                <div className="flex justify-end">
                <Button>{t('discussion_detail.post_reply_button')}</Button>
                </div>
            </div>
            </div>
        </div>
      </div>
    </div>
  );
}

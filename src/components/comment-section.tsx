// src/components/comment-section.tsx
"use client";

import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { type Comment } from "@/lib/types";
import { useTranslation } from "@/hooks/use-translation";
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '@/contexts/auth-context';

type CommentSectionProps = {
    comments: Comment[];
    postId: string;
    onCommentPosted: () => void;
};

export default function CommentSection({ comments, postId, onCommentPosted }: CommentSectionProps) {
  const { t } = useTranslation();
  const { user, isLoggedIn } = useAuth();

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return '';
    return formatDistanceToNow(new Date(dateString), { addSuffix: true });
  }

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold font-headline">
        {t('comments.discussion_title')} ({comments.length})
      </h2>
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4">
            <Link href={`/profile/${comment.author.id}`}>
                <Avatar>
                <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} />
                <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
            </Link>
            <div className="flex-1">
              <div className="flex items-baseline gap-2">
                <Link href={`/profile/${comment.author.id}`} className="font-semibold hover:underline">{comment.author.name}</Link>
                <p className="text-xs text-muted-foreground">{formatDate(comment.createdAt as string)}</p>
              </div>
              <p className="text-foreground/90">{comment.text}</p>
            </div>
          </div>
        ))}
      </div>
      
      {isLoggedIn ? (
        <div className="pt-6">
          <h3 className="text-lg font-semibold mb-2">{t('comments.join_conversation_title')}</h3>
          <div className="flex gap-4">
            <Avatar>
              <AvatarImage src={user?.avatarUrl} alt={user?.displayName} />
              <AvatarFallback>{user?.displayName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-2">
              <Textarea placeholder={t('comments.placeholder')} />
              <div className="flex justify-end">
                <Button>{t('comments.post_button')}</Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="pt-6 text-center">
            <p className="text-muted-foreground">
                <Link href="/login" className="text-primary underline">Log in</Link> to join the conversation.
            </p>
        </div>
      )}
    </section>
  );
}

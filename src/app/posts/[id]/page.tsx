// src/app/posts/[id]/page.tsx
"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Post } from '@/lib/types';
import { getPost } from '@/lib/firestore-service';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import CommentSection from '@/components/comment-section';
import { Separator } from '@/components/ui/separator';
import { Loader2, BookOpen, BrainCircuit } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import Link from 'next/link';
import { format } from 'date-fns';
import ReactMarkdown from 'react-markdown';

export default function PostDetailPage() {
  const { t } = useTranslation();
  const params = useParams();
  const id = params.id as string;
  
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchPost = useCallback(async () => {
    setLoading(true);
    try {
      const fetchedPost = await getPost(id);
      if (fetchedPost) {
        setPost(fetchedPost);
      } else {
        notFound();
      }
    } catch (error) {
      console.error("Failed to fetch post:", error);
      notFound();
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (!id) return;
    fetchPost();
  }, [id, fetchPost]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  if (!post) {
    return notFound();
  }
  
  const Icon = post.type === 'method' ? BookOpen : BrainCircuit;

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="bg-card rounded-2xl shadow-sm border overflow-hidden">
        {post.imageUrl && (
            <div className="relative h-64 w-full bg-muted">
                <Image
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover"
                    data-ai-hint={post.imageHint}
                />
            </div>
        )}
        <div className="p-6 md:p-8">
          <header className="mb-6">
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary">{post.subject}</Badge>
              <Badge variant="secondary">{post.gradeLevel}</Badge>
              <Badge variant="secondary">{post.type === 'method' ? t('post.type_method') : t('post.type_knowledge')}</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-primary">
              {post.title}
            </h1>
            <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
              <Link href={`/profile/${post.author.id}`} className="flex items-center gap-2 hover:underline">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
                  <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-medium text-foreground">{post.author.name}</span>
              </Link>
              <span>•</span>
              <time dateTime={post.createdAt as string}>
                {format(new Date(post.createdAt as string), 'MMMM d, yyyy')}
              </time>
            </div>
          </header>
          <article className="prose prose-lg dark:prose-invert max-w-none mb-8">
            <ReactMarkdown
                components={{
                    a: ({node, ...props}) => <a className="text-primary hover:underline" {...props} />,
                }}
            >
                {post.content}
            </ReactMarkdown>
          </article>
          
          <Separator className="my-8" />
          
          <CommentSection 
            comments={post.comments || []} 
            postId={post.id}
            onCommentPosted={fetchPost}
          />
        </div>
      </div>
    </div>
  );
}

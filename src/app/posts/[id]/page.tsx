// src/app/posts/[id]/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { getPost } from '@/lib/firestore-service';
import { notFound, useParams } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Loader2, BookOpen, BrainCircuit } from 'lucide-react';
import { useTranslation } from "@/hooks/use-translation";
import type { Post } from '@/lib/types';
import Link from 'next/link';
import CommentSection from '@/components/comment-section';
import { formatDistanceToNow } from 'date-fns';


export default function PostDetailPage() {
  const { t } = useTranslation();
  const params = useParams();
  const id = params.id as string;
  
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchPost = async () => {
      setLoading(true);
      const fetchedPost = await getPost(id);
      if (fetchedPost) {
        setPost(fetchedPost);
      } else {
        notFound();
      }
      setLoading(false);
    };
    fetchPost();
  }, [id]);

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return '';
    return formatDistanceToNow(new Date(dateString), { addSuffix: true });
  }

  if (loading || !post) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }
  
  const Icon = post.type === 'method' ? BookOpen : BrainCircuit;

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="space-y-8">
        
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
             <Badge variant="secondary">{post.subject}</Badge>
             <Badge variant="secondary">{post.gradeLevel}</Badge>
             <Badge variant={post.type === 'method' ? 'default' : 'outline'}>{post.type}</Badge>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-primary">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href={`/profile/${post.author.id}`} className="flex items-center gap-2 hover:underline">
              <Avatar className="h-8 w-8">
                <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
                <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="font-medium text-foreground">{post.author.name}</span>
            </Link>
            <span>•</span>
            <span>{formatDate(post.createdAt as string)}</span>
          </div>
        </header>
        
        <div className="relative h-64 md:h-96 w-full rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <Icon className="h-24 w-24 text-primary-foreground/50"/>
        </div>
        
        <article className="prose dark:prose-invert prose-lg max-w-none">
          {post.content}
        </article>
        
        <CommentSection comments={post.comments || []} postId={post.id} />
      </div>
    </div>
  );
}
// src/app/posts/[id]/page.tsx
"use client";

import * as React from 'react';
import { getPost } from '@/lib/firestore-service';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { BookOpen, BrainCircuit, Loader2 } from 'lucide-react';
import CommentSection from '@/components/comment-section';
import { Separator } from '@/components/ui/separator';
import { useTranslation } from '@/hooks/use-translation';
import type { Post } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';


// Helper function to render content with special formatting for headings
const renderContent = (content: string) => {
  const lines = content.split('\n');
  return lines.map((line, index) => {
    // Regex to match lines starting with an emoji, ##, or specific keywords
    if (line.match(/^(🎯|🧑‍🤝‍🧑|💬|🌟|🛠️|###|Kelebihan peer-to-peer:|##|.*:$)/)) {
      const cleanedLine = line.replace(/^(###\s*|##\s*)/, ''); // Remove '## ' or '### ' from the start
      const plainLine = cleanedLine.replace(/\*\*(.*?)\*\*/g, '$1');
      return (
        <h3 key={index} className="font-serif text-2xl font-bold mt-6 mb-2 text-primary/90">
          {plainLine}
        </h3>
      );
    }
    // Remove markdown-style bolding (**) and render as plain text for now
    const plainLine = line.replace(/\*\*(.*?)\*\*/g, '$1');
    return (
      <p key={index} className="mb-4">
        {plainLine}
      </p>
    );
  });
};


export default function PostDetailPage() {
  const { t } = useTranslation();
  const params = useParams();
  const id = params.id as string;
  const [post, setPost] = React.useState<Post | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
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
  const postType = post.type === 'method' ? t('post.type_method') : t('post.type_knowledge');
  
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="space-y-6">
        <header className="space-y-4">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="flex items-center gap-2">
              <Icon className="h-4 w-4" />
              <span>{postType}</span>
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-muted-foreground">
            <Link href={`/profile/${post.author.id}`} className="flex items-center gap-2 hover:underline">
              <Avatar className="h-10 w-10">
                <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
                <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-foreground">{post.author.name}</p>
                <p className="text-sm">{formatDate(post.createdAt as string)}</p>
              </div>
            </Link>
            <div className="flex gap-2">
                <Badge variant="outline">{post.subject}</Badge>
                <Badge variant="outline">{post.gradeLevel}</Badge>
            </div>
          </div>
        </header>
        
        <div className="relative h-64 md:h-96 w-full rounded-2xl overflow-hidden shadow-lg">
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover"
            data-ai-hint={post.imageHint}
          />
        </div>
        
        <article className="prose-lg max-w-none text-foreground/90 leading-relaxed">
          {renderContent(post.content)}
        </article>
        
        <Separator />
        
        <CommentSection comments={post.comments} postId={post.id} />
      </div>
    </div>
  );
}

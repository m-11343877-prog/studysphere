// src/app/posts/[id]/page.tsx
"use client";

import * as React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { BookOpen, BrainCircuit, Loader2 } from 'lucide-react';
import CommentSection from '@/components/comment-section';
import { Separator } from '@/components/ui/separator';
import { useTranslation } from '@/hooks/use-translation';
import { getPostById } from '@/lib/firestore-service';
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


export default function PostDetailPage({ params }: { params: { id: string } }) {
  const { t } = useTranslation();
  const [post, setPost] = React.useState<Post | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (params.id) {
      getPostById(params.id)
        .then(fetchedPost => {
          if (fetchedPost) {
            setPost(fetchedPost);
          }
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
    }
  }, [params.id]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  if (!post) {
    notFound();
  }

  const Icon = post.type === 'method' ? BookOpen : BrainCircuit;
  const postType = post.type === 'method' ? t('post.type_method') : t('post.type_knowledge');

  const formattedDate = post.createdAt ? formatDistanceToNow(post.createdAt.toDate(), { addSuffix: true }) : 'some time ago';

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
            <div className="flex items-center gap-2">
              <Avatar className="h-10 w-10">
                <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
                <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-foreground">{post.author.name}</p>
                <p className="text-sm">{formattedDate}</p>
              </div>
            </div>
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
        
        <CommentSection comments={post.comments} />
      </div>
    </div>
  );
}

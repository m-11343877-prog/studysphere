// src/components/post-card.tsx
"use client";

import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Post } from '@/lib/types';
import { Heart, MessageCircle, ArrowRight, BookOpen, BrainCircuit } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  const { t } = useTranslation();
  
  const postType = post.type === 'method' ? t('post.type_method_short') : t('post.type_knowledge_short');
  const commentCount = Array.isArray(post.comments) ? post.comments.length : 0;
  const Icon = post.type === 'method' ? BookOpen : BrainCircuit;

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 shadow-sm hover:shadow-lg rounded-lg border group hover:-translate-y-1">
      {post.imageUrl ? (
        <CardHeader className="p-0 relative">
            <Link href={`/posts/${post.id}`}>
                <div className="relative h-36 w-full">
                    <Image
                        src={post.imageUrl}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform"
                        data-ai-hint={post.imageHint || 'abstract background'}
                    />
                </div>
            </Link>
        </CardHeader>
      ) : (
        // Optional: you can add a placeholder header for posts without images if you want
        // For now, we will render nothing, making the card content come first.
        <CardHeader className="p-2"> 
            <div className="flex flex-wrap gap-1">
                <Badge variant="outline" className="text-xs">{post.subject}</Badge>
                <Badge variant="outline" className="text-xs">{post.gradeLevel}</Badge>
            </div>
        </CardHeader>
      )}
      
      <CardContent className="p-4 flex flex-col flex-grow">
        {!post.imageUrl && (
            <div className="flex-grow"></div>
        )}
        <CardTitle className="font-semibold text-base leading-tight line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
        </CardTitle>
        {post.imageUrl && (
            <p className="text-xs text-muted-foreground line-clamp-2 flex-grow">{post.content}</p>
        )}
      </CardContent>

      <CardFooter className="p-3 pt-0 flex justify-between items-center bg-muted/50">
        <Link href={`/profile/${post.author.id}`} className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
            <AvatarFallback className="text-xs">{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-xs font-semibold text-foreground">{post.author.name}</p>
          </div>
        </Link>
         <div className="flex items-center gap-3 text-muted-foreground">
            <span className="flex items-center gap-1 text-xs">
                <Heart className="h-3 w-3" />
                {post.likesCount}
            </span>
            <span className="flex items-center gap-1 text-xs">
                <MessageCircle className="h-3 w-3" />
                {commentCount}
            </span>
        </div>
      </CardFooter>
    </Card>
  );
}

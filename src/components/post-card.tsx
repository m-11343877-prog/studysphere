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
import { Heart, MessageCircle, ArrowRight } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  const { t } = useTranslation();
  
  const postType = post.type === 'method' ? t('post.type_method_short') : t('post.type_knowledge_short');
  const commentCount = Array.isArray(post.comments) ? post.comments.length : 0;

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 shadow-lg hover:shadow-2xl rounded-2xl bg-card border group hover:-translate-y-2">
      <CardHeader className="p-0 relative">
        <Link href={`/posts/${post.id}`}>
            <div className="relative h-48 w-full">
                <Image
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover"
                    data-ai-hint={post.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
        </Link>
         <Badge className="absolute top-4 right-4">{postType}</Badge>
      </CardHeader>
      
      <CardContent className="p-6 flex flex-col flex-grow">
        <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="secondary">{post.subject}</Badge>
            <Badge variant="secondary">{post.gradeLevel}</Badge>
        </div>
        <CardTitle className="font-bold text-lg leading-tight line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
        </CardTitle>
        <div className="flex-grow"></div>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex justify-between items-center">
        <Link href={`/profile/${post.author.id}`} className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold text-foreground">{post.author.name}</p>
            <p className="text-xs text-muted-foreground">{post.createdAt as string}</p>
          </div>
        </Link>
         <div className="flex items-center gap-4 text-muted-foreground">
            <span className="flex items-center gap-1.5 text-sm">
                <Heart className="h-4 w-4" />
                {post.likesCount}
            </span>
            <span className="flex items-center gap-1.5 text-sm">
                <MessageCircle className="h-4 w-4" />
                {commentCount}
            </span>
        </div>
      </CardFooter>
    </Card>
  );
}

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
import { BookOpen, BrainCircuit, Heart, MessageCircle } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  const { t } = useTranslation();
  const Icon = post.type === 'method' ? BookOpen : BrainCircuit;

  const postType = post.type === 'method' ? t('post.type_method_short') : t('post.type_knowledge_short');

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <Link href={`/posts/${post.id}`} className="block">
        <div className="relative h-40 w-full">
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover"
            data-ai-hint={post.imageHint}
          />
           <Badge variant="secondary" className="absolute top-2 right-2 flex items-center gap-1">
             <Icon className="h-3 w-3" />
             {postType}
           </Badge>
        </div>
      </Link>
      <CardHeader>
        <Link href={`/posts/${post.id}`} className="block">
          <CardTitle className="font-headline text-lg leading-tight hover:text-primary transition-colors">
            {post.title}
          </CardTitle>
        </Link>
        <div className="flex items-center gap-2 pt-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{post.author.name}</p>
            <p className="text-xs text-muted-foreground">{post.createdAt}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex gap-2">
            <Badge variant="outline">{post.subject}</Badge>
            <Badge variant="outline">{post.gradeLevel}</Badge>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div className="flex items-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-1">
                <Heart className="h-4 w-4" />
                <span className="text-sm">{post.likesCount}</span>
            </div>
            <div className="flex items-center gap-1">
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm">{post.comments.length}</span>
            </div>
        </div>
        <Button size="sm" variant="ghost" asChild>
          <Link href={`/posts/${post.id}`}>
            {t('post.view_button')}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
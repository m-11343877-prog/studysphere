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
import { BookOpen, BrainCircuit, Heart, MessageCircle, ArrowRight } from 'lucide-react';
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
      <div className="relative h-48 w-full">
        <Link href={`/posts/${post.id}`} className="block h-full w-full">
            <Image
                src={post.imageUrl}
                alt={post.title}
                fill
                className="object-cover"
                data-ai-hint={post.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </Link>
        <div className="absolute bottom-0 p-4 w-full">
            <Badge variant="secondary" className="flex items-center gap-1 w-fit mb-2">
                <Icon className="h-3 w-3" />
                {postType}
            </Badge>
            <Link href={`/posts/${post.id}`} className="block">
                <CardTitle className="font-headline text-lg leading-tight text-white hover:text-primary-foreground/80 transition-colors">
                    {post.title}
                </CardTitle>
            </Link>
        </div>
      </div>
      
      <CardHeader>
        <div className="flex items-center gap-2 pt-2">
          <Avatar className="h-10 w-10">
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
        <div className="flex flex-wrap gap-2">
            <Badge variant="outline">{post.subject}</Badge>
            <Badge variant="outline">{post.gradeLevel}</Badge>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between items-center bg-muted/50 p-4">
        <div className="flex items-center gap-4 text-muted-foreground">
            <button className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Heart className="h-4 w-4" />
                <span className="text-sm font-medium">{post.likesCount}</span>
            </button>
            <div className="flex items-center gap-1.5">
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm font-medium">{post.comments.length}</span>
            </div>
        </div>
        <Button size="sm" asChild>
          <Link href={`/posts/${post.id}`}>
            {t('post.view_button')} <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

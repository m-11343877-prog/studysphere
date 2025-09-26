// src/components/post-card.tsx
"use client";

import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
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

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 shadow-md hover:shadow-xl rounded-2xl">
      <div className="relative h-48 w-full">
        <Link href={`/posts/${post.id}`} className="block h-full w-full">
            <Image
                src={post.imageUrl}
                alt={post.title}
                fill
                className="object-cover"
                data-ai-hint={post.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/0"></div>
             <div className="absolute top-4 left-4">
                <Badge variant="secondary" className="backdrop-blur-sm bg-white/20 text-white border-0">
                    {postType}
                </Badge>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
                 <h3 className="font-bold text-xl text-white leading-tight line-clamp-2">
                    {post.title}
                 </h3>
            </div>
        </Link>
      </div>
      
      <CardContent className="p-4 flex flex-col flex-grow">
        <div className="flex items-center gap-3 mb-4">
          <Avatar className="h-10 w-10 border-2 border-white">
            <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold">{post.author.name}</p>
            <p className="text-xs text-muted-foreground">{post.createdAt}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="outline">{post.subject}</Badge>
            <Badge variant="outline">{post.gradeLevel}</Badge>
        </div>

        <div className="flex-grow"></div>

        <div className="flex justify-between items-center mt-4 pt-4 border-t">
             <div className="flex items-center gap-4 text-muted-foreground">
                <span className="flex items-center gap-1.5 text-sm">
                    <Heart className="h-4 w-4" />
                    {post.likesCount}
                </span>
                <span className="flex items-center gap-1.5 text-sm">
                    <MessageCircle className="h-4 w-4" />
                    {post.comments.length}
                </span>
            </div>
            <Button size="sm" asChild>
              <Link href={`/posts/${post.id}`}>
                {t('post.view_button')} <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}

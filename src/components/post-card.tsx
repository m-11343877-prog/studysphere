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
  const roleVariant = post.author.role === 'teacher' ? 'default' : 'secondary';

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 shadow-sm hover:shadow-lg rounded-2xl bg-muted/30 border-none">
      <div className="relative h-40 w-full rounded-t-2xl overflow-hidden bg-accent">
        <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-contain p-4"
            data-ai-hint={post.imageHint}
        />
      </div>
      
      <CardContent className="p-4 flex flex-col flex-grow">
         <h3 className="font-bold text-base text-foreground leading-tight line-clamp-2 mb-2">
            {post.title}
         </h3>

        <div className="flex items-center gap-2 mb-4">
          <Avatar className="h-6 w-6">
            <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <p className="text-xs font-semibold text-muted-foreground">{post.author.name}</p>
          <Badge variant={roleVariant} className="text-xs capitalize">{post.author.role}</Badge>
        </div>

        <div className="flex-grow"></div>

        <div className="flex justify-between items-center mt-2 pt-2">
             <div className="flex items-center gap-3 text-muted-foreground">
                <span className="flex items-center gap-1 text-sm">
                    <Heart className="h-4 w-4" />
                    {post.likesCount}
                </span>
                <span className="flex items-center gap-1 text-sm">
                    <MessageCircle className="h-4 w-4" />
                    {post.comments.length}
                </span>
            </div>
            <Button size="sm" variant="link" asChild className="p-0 text-primary font-bold">
              <Link href={`/posts/${post.id}`}>
                {t('post.explore_button')} <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}

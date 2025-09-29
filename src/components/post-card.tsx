// src/components/post-card.tsx
"use client";

import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Post } from '@/lib/types';
import { Heart, MessageCircle, ArrowRight } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { formatDistanceToNow } from 'date-fns';

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  const { t } = useTranslation();
  
  const postType = post.type === 'method' ? t('post.type_method_short') : t('post.type_knowledge_short');

  const formattedDate = post.createdAt ? formatDistanceToNow(post.createdAt.toDate(), { addSuffix: true }) : 'some time ago';

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 shadow-sm hover:shadow-lg rounded-2xl bg-card border">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
            <Image
                src={post.imageUrl}
                alt={post.title}
                fill
                className="object-cover"
                data-ai-hint={post.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <Badge className="absolute top-3 right-3">{postType}</Badge>
            <div className="absolute bottom-4 left-4">
                 <h3 className="font-bold text-lg text-white leading-tight line-clamp-2">
                    {post.title}
                 </h3>
            </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-4 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold text-foreground">{post.author.name}</p>
            <p className="text-xs text-muted-foreground">{formattedDate}</p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="outline">{post.subject}</Badge>
            <Badge variant="outline">{post.gradeLevel}</Badge>
        </div>

        <div className="flex-grow"></div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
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
            {t('post.view_button')} <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

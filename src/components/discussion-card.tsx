// src/components/discussion-card.tsx
"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type Discussion } from "@/lib/types";
import { MessageSquare, Eye } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";

interface DiscussionCardProps {
  discussion: Discussion;
}

export default function DiscussionCard({ discussion }: DiscussionCardProps) {
  const { t } = useTranslation();
  return (
    <Card className="hover:border-primary/50 transition-colors group">
      <CardHeader>
        <Link href={`/discussions/${discussion.id}`}>
          <CardTitle className="font-semibold text-base md:text-lg group-hover:text-primary transition-colors line-clamp-1">
            {discussion.title}
          </CardTitle>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground mt-1">
            <Avatar className="h-6 w-6">
            <AvatarImage src={discussion.author.avatarUrl} alt={discussion.author.name} />
            <AvatarFallback>{discussion.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-medium text-foreground">{discussion.author.name}</span>
            <span>·</span>
            <span>{discussion.createdAt as string}</span>
        </div>
        <div className="col-span-6 md:col-span-3 text-sm text-muted-foreground flex justify-start items-center gap-4 mt-4">
            <div className="flex items-center gap-1.5">
                <MessageSquare className="h-4 w-4" />
                <span>{discussion.messageCount}</span>
            </div>
            <div className="flex items-center gap-1.5">
                <Eye className="h-4 w-4" />
                <span>{discussion.messageCount * 13}</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

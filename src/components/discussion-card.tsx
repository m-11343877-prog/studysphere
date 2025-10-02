// src/components/discussion-card.tsx
"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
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
      <CardContent className="p-4 grid grid-cols-12 gap-4 items-center">
        <div className="col-span-2 md:col-span-1 text-center">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-muted flex items-center justify-center">
            <MessageSquare className="h-5 w-5 md:h-6 md:h-6 text-primary" />
          </div>
        </div>
        <div className="col-span-10 md:col-span-8">
          <Link href={`/discussions/${discussion.id}`}>
            <h3 className="font-semibold text-base md:text-lg group-hover:text-primary transition-colors">
              {discussion.title}
            </h3>
          </Link>
          <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground mt-1">
             <Avatar className="h-5 w-5">
              <AvatarImage src={discussion.author.avatarUrl} alt={discussion.author.name} />
              <AvatarFallback>{discussion.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-medium text-foreground">{discussion.author.name}</span>
            <span>·</span>
            <span>{discussion.createdAt as string}</span>
          </div>
        </div>
        <div className="col-span-6 md:col-span-3 text-sm text-muted-foreground flex justify-end items-center gap-4">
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

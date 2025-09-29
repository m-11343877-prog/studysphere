// src/components/discussion-card.tsx
"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { type Discussion } from "@/lib/types";
import { MessageSquare } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { formatDistanceToNow } from "date-fns";
import { Timestamp } from "firebase/firestore";

function safeFormatDistanceToNow(date: Date | Timestamp | undefined | null): string {
    if (!date) return '';
    const dateObj = date instanceof Timestamp ? date.toDate() : date;
    try {
        return formatDistanceToNow(dateObj, { addSuffix: true });
    } catch (error) {
        console.error("Error formatting date:", error);
        return '';
    }
}


export default function DiscussionCard({ discussion }: DiscussionCardProps) {
  const { t } = useTranslation();
  
  const createdAtFormatted = safeFormatDistanceToNow(discussion.createdAt);
  const lastActivityFormatted = safeFormatDistanceTonow(discussion.lastActivity);

  return (
    <Card className="hover:border-primary/50 transition-colors">
      <CardContent className="p-4 grid grid-cols-12 gap-4 items-center">
        <div className="col-span-1 text-center hidden md:block">
          <MessageSquare className="h-8 w-8 mx-auto text-primary" />
        </div>
        <div className="col-span-12 md:col-span-8">
          <Link href={`/discussions/${discussion.id}`}>
            <h3 className="font-semibold text-lg hover:text-primary transition-colors">
              {discussion.title}
            </h3>
          </Link>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
             <Avatar className="h-6 w-6">
              <AvatarImage src={discussion.author.avatarUrl} alt={discussion.author.name} />
              <AvatarFallback>{discussion.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-medium text-foreground">{discussion.author.name}</span>
            <span>{t('discussion_card.started')} {createdAtFormatted}</span>
          </div>
        </div>
        <div className="col-span-6 md:col-span-1 text-center">
          <div className="font-bold text-lg">{discussion.messageCount}</div>
          <div className="text-sm text-muted-foreground">{t('discussion_card.replies')}</div>
        </div>
        <div className="col-span-6 md:col-span-2 text-sm text-muted-foreground text-right">
            <div>{t('discussion_card.last_activity')}</div>
            <div>{lastActivityFormatted}</div>
        </div>
      </CardContent>
    </Card>
  );
}
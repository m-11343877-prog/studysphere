// src/components/discussion-card.tsx
"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { type Discussion } from "@/lib/types";
import { MessageSquare, Clock } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface DiscussionCardProps {
  discussion: Discussion;
}

export default function DiscussionCard({ discussion }: DiscussionCardProps) {
  const { t } = useTranslation();
  const { isLoggedIn } = useAuth();
  const { toast } = useToast();

  return (
     <Link href={`/discussions/${discussion.id}`} className="discussion-card block bg-card/50 dark:bg-primary/10 rounded-xl p-5 border-l-4 border-accent transition-all duration-300 hover:bg-card hover:shadow-lg hover:translate-x-1 cursor-pointer">
        <div className="discussion-content mb-3">
            <h3 className="discussion-title text-lg font-semibold text-foreground mb-2">{discussion.title}</h3>
            <p className="discussion-text text-sm text-muted-foreground line-clamp-2">
                {discussion.messages && discussion.messages.length > 0 ? discussion.messages[0].text : ''}
            </p>
        </div>
        <div className="discussion-meta flex justify-between items-center text-xs text-muted-foreground/80">
            <div className="discussion-author flex items-center gap-2">
                <div className="author-avatar w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xs">
                    {discussion.author.name.charAt(0)}
                </div>
                <span>{discussion.author.name}</span>
            </div>
            <div className="discussion-stats flex items-center gap-4">
                <span className="stat flex items-center gap-1.5">
                    <MessageSquare className="h-4 w-4" />
                    <span>{discussion.messageCount} replies</span>
                </span>
                <span className="stat flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    <span>{discussion.createdAt as string}</span>
                </span>
            </div>
        </div>
    </Link>
  );
}

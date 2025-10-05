// src/components/discussion-card.tsx
"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { type Discussion } from "@/lib/types";
import { MessageSquare, ArrowUp, ArrowDown, Clock } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useState, useTransition } from "react";
import { handleVoteAction } from "@/app/actions";

interface DiscussionCardProps {
  discussion: Discussion;
}

export default function DiscussionCard({ discussion: initialDiscussion }: DiscussionCardProps) {
  const { user, isLoggedIn } = useAuth();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const handleVote = (voteType: 'upvote' | 'downvote') => {
    if (!isLoggedIn || !user) {
        toast({ title: "Please log in to vote.", variant: "destructive" });
        return;
    }
    if (isPending) return;

    startTransition(async () => {
        try {
            await handleVoteAction({ discussionId: initialDiscussion.id, userId: user.id, voteType });
        } catch(e) {
            toast({ title: "Vote failed", description: "Please try again later.", variant: "destructive" });
        }
    });
  };

  const hasUpvoted = user && initialDiscussion.upvoters?.includes(user.id);
  const hasDownvoted = user && initialDiscussion.downvoters?.includes(user.id);

  return (
    <div
      key={initialDiscussion.id}
      className="bg-card rounded-2xl p-6 shadow-sm border hover:shadow-md transition-all duration-300 group"
    >
      <div className="flex gap-4">
        {/* Voting */}
        <div className="flex flex-col items-center space-y-2">
          <button
            onClick={() => handleVote('upvote')}
            disabled={isPending}
            className={cn(
                "p-2 rounded-lg transition-colors duration-200", 
                hasUpvoted 
                ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                : 'bg-muted text-muted-foreground hover:bg-green-100 dark:hover:bg-green-900/20 hover:text-green-500'
            )}
          >
            <ArrowUp className="h-5 w-5" />
          </button>
          <span className={cn(
              "font-semibold text-sm", 
              initialDiscussion.votes > 0 ? 'text-green-600 dark:text-green-400' : 
              initialDiscussion.votes < 0 ? 'text-red-600 dark:text-red-400' : 'text-slate-500 dark:text-slate-400'
            )}>
            {initialDiscussion.votes || 0}
          </span>
          <button
            onClick={() => handleVote('downvote')}
            disabled={isPending}
            className={cn(
                "p-2 rounded-lg transition-colors duration-200", 
                hasDownvoted
                ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                : 'bg-muted text-muted-foreground hover:bg-red-100 dark:hover:bg-red-900/20 hover:text-red-500'
                )}
          >
            <ArrowDown className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
            <Link href={`/discussions/${initialDiscussion.id}`}>{initialDiscussion.title}</Link>
          </h3>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
             <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                    <AvatarImage src={initialDiscussion.author.avatarUrl} alt={initialDiscussion.author.name} />
                    <AvatarFallback className="text-xs">{initialDiscussion.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-medium">{initialDiscussion.author.name}</span>
            </div>
            <span className="flex items-center gap-1.5"><MessageSquare className="h-4 w-4"/>{initialDiscussion.messageCount} replies</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4"/>{initialDiscussion.createdAt as string}</span>
          </div>
        </div>

      </div>
    </div>
  );
}

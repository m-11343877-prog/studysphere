// src/components/discussion-card.tsx
"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { type Discussion } from "@/lib/types";
import { MessageSquare, ArrowUp, ArrowDown, Share } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { handleVoteAction } from "@/app/actions";

interface DiscussionCardProps {
  discussion: Discussion;
}

export default function DiscussionCard({ discussion: initialDiscussion }: DiscussionCardProps) {
  const { isLoggedIn } = useAuth();
  const { toast } = useToast();
  const [discussion, setDiscussion] = useState(initialDiscussion);
  const [isVoting, setIsVoting] = useState(false);

  // Optimistic updates for user interactions
  const [optimisticVote, setOptimisticVote] = useState<{ type: 'up' | 'down' | null, amount: number }>({ type: null, amount: 0 });

  const handleVote = async (voteType: 'upvote' | 'downvote') => {
    if (!isLoggedIn) {
        toast({ title: "Please log in to vote.", variant: "destructive" });
        return;
    }
    if(isVoting) return;
    setIsVoting(true);

    try {
        await handleVoteAction({ discussionId: discussion.id, voteType });
        // Note: Revalidation will happen on the server, but we can do an optimistic update here if desired
    } catch(e) {
        toast({ title: "Vote failed", description: "Please try again later.", variant: "destructive" });
    } finally {
        setIsVoting(false);
    }
  };

  return (
    <div
      key={discussion.id}
      className="bg-card rounded-2xl p-6 shadow-sm border hover:shadow-md transition-all duration-300 group"
    >
      <div className="flex gap-4">
        {/* Voting */}
        <div className="flex flex-col items-center space-y-2">
          <button
            onClick={() => handleVote('upvote')}
            disabled={isVoting}
            className={cn("p-2 rounded-lg transition-colors duration-200", "bg-muted text-muted-foreground hover:bg-green-100 dark:hover:bg-green-900/20 hover:text-green-500")}
          >
            <ArrowUp className="h-5 w-5" />
          </button>
          <span className={cn("font-semibold text-sm", discussion.votes > 0 ? 'text-green-600 dark:text-green-400' : discussion.votes < 0 ? 'text-red-600 dark:text-red-400' : 'text-slate-500 dark:text-slate-400')}>
            {discussion.votes || 0}
          </span>
          <button
            onClick={() => handleVote('downvote')}
            disabled={isVoting}
            className={cn("p-2 rounded-lg transition-colors duration-200", "bg-muted text-muted-foreground hover:bg-red-100 dark:hover:bg-red-900/20 hover:text-red-500")}
          >
            <ArrowDown className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
            <Link href={`/discussions/${discussion.id}`}>{discussion.title}</Link>
          </h3>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span className="font-medium">{discussion.author.name}</span>
            <span>{discussion.messageCount} replies</span>
            <span>{discussion.createdAt as string}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          <button className="p-2 text-muted-foreground hover:text-primary hover:bg-accent/50 rounded-lg transition-colors duration-200">
            <MessageCircle className="h-5 w-5" />
          </button>
          <button className="p-2 text-muted-foreground hover:text-green-500 hover:bg-green-100/50 rounded-lg transition-colors duration-200">
            <Share className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// src/components/discussion-card.tsx
"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { type Discussion } from "@/lib/types";
import { MessageSquare, Eye, ArrowUp, ArrowDown } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { Button } from "./ui/button";
import { handleVoteAction } from "@/app/actions";
import { useState } from "react";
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
  const [optimisticVotes, setOptimisticVotes] = useState(discussion.votes || 0);
  const [voteType, setVoteType] = useState<'up' | 'down' | null>(null);

  const handleVote = async (type: 'upvote' | 'downvote') => {
    if (!isLoggedIn) {
      toast({ title: "Please log in to vote.", variant: "destructive" });
      return;
    }

    let newOptimisticVotes = optimisticVotes;
    if (type === 'upvote') {
        if (voteType === 'up') { // Cancel upvote
            newOptimisticVotes -= 1;
            setVoteType(null);
        } else if (voteType === 'down') { // Change from downvote to upvote
            newOptimisticVotes += 2;
            setVoteType('up');
        } else { // New upvote
            newOptimisticVotes += 1;
            setVoteType('up');
        }
    } else { // downvote
        if (voteType === 'down') { // Cancel downvote
            newOptimisticVotes += 1;
            setVoteType(null);
        } else if (voteType === 'up') { // Change from upvote to downvote
            newOptimisticVotes -= 2;
            setVoteType('down');
        } else { // New downvote
            newOptimisticVotes -= 1;
            setVoteType('down');
        }
    }
    
    setOptimisticVotes(newOptimisticVotes);

    try {
      await handleVoteAction({ discussionId: discussion.id, voteType: type });
    } catch (error) {
      // Revert optimistic update on error
      setOptimisticVotes(discussion.votes || 0);
      setVoteType(null); // Reset vote state
      toast({ title: "Vote failed", description: "Could not register your vote.", variant: "destructive" });
    }
  };


  return (
    <div className="bg-card rounded-2xl p-6 shadow-lg border hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 group">
        <div className="flex gap-4">
            <div className="flex flex-col items-center gap-1">
                <Button variant="ghost" size="icon" className={cn("rounded-full text-muted-foreground hover:bg-accent/10 hover:text-accent", voteType === 'up' && 'bg-accent/20 text-accent')} onClick={() => handleVote('upvote')}>
                    <ArrowUp className="h-5 w-5" />
                </Button>
                <span className={cn(
                    "font-bold text-lg",
                    optimisticVotes > 0 && "text-accent",
                    optimisticVotes === 0 && "text-muted-foreground",
                    optimisticVotes < 0 && "text-secondary"
                )}>
                    {optimisticVotes}
                </span>
                <Button variant="ghost" size="icon" className={cn("rounded-full text-muted-foreground hover:bg-secondary/10 hover:text-secondary", voteType === 'down' && 'bg-secondary/20 text-secondary')} onClick={() => handleVote('downvote')}>
                    <ArrowDown className="h-5 w-5" />
                </Button>
            </div>
            <div className="flex-1">
                <Link href={`/discussions/${discussion.id}`}>
                    <h3 className="font-semibold text-lg md:text-xl group-hover:text-primary transition-colors line-clamp-2">
                        {discussion.title}
                    </h3>
                </Link>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {discussion.messages && discussion.messages[0]?.text || ''}
                </p>

                <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                        <Link href={`/profile/${discussion.author.id}`} className="flex items-center gap-2 hover:underline">
                            <Avatar className="h-7 w-7">
                                <AvatarImage src={discussion.author.avatarUrl} alt={discussion.author.name} />
                                <AvatarFallback>{discussion.author.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-foreground">{discussion.author.name}</span>
                        </Link>
                        <span>·</span>
                        <span>{discussion.createdAt as string}</span>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                            <MessageSquare className="h-4 w-4" />
                            <span>{discussion.messageCount}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Eye className="h-4 w-4" />
                            <span>{discussion.messageCount * 13}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}

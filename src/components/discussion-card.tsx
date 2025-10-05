// src/components/discussion-card.tsx
"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { type Discussion } from "@/lib/types";
import { MessageSquare, Clock, ArrowUp, ArrowDown } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { handleVoteAction } from "@/app/actions";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";

interface DiscussionCardProps {
  discussion: Discussion;
}

export default function DiscussionCard({ discussion }: DiscussionCardProps) {
  const { t } = useTranslation();
  const { user, isLoggedIn } = useAuth();
  const { toast } = useToast();

  const [currentVote, setCurrentVote] = useState(discussion.votes);
  const [userVote, setUserVote] = useState<'up' | 'down' | null>(
    user ? (discussion.upvoters?.includes(user.id) ? 'up' : discussion.downvoters?.includes(user.id) ? 'down' : null) : null
  );

  const handleVote = async (voteType: 'upvote' | 'downvote') => {
    if (!isLoggedIn || !user) {
        toast({ title: "Please log in to vote.", variant: "destructive"});
        return;
    }

    // Optimistic UI Update
    let newVoteCount = currentVote;
    let newUserVote = userVote;

    if (voteType === 'upvote') {
      if (userVote === 'up') { // undo upvote
        newVoteCount -= 1;
        newUserVote = null;
      } else if (userVote === 'down') { // change from down to up
        newVoteCount += 2;
        newUserVote = 'up';
      } else { // new upvote
        newVoteCount += 1;
        newUserVote = 'up';
      }
    } else { // downvote
       if (userVote === 'down') { // undo downvote
        newVoteCount += 1;
        newUserVote = null;
      } else if (userVote === 'up') { // change from up to down
        newVoteCount -= 2;
        newUserVote = 'down';
      } else { // new downvote
        newVoteCount -= 1;
        newUserVote = 'down';
      }
    }

    setCurrentVote(newVoteCount);
    setUserVote(newUserVote);

    try {
        await handleVoteAction({ discussionId: discussion.id, userId: user.id, voteType });
    } catch (error) {
        // Revert UI on error
        setCurrentVote(discussion.votes);
        setUserVote(user ? (discussion.upvoters?.includes(user.id) ? 'up' : discussion.downvoters?.includes(user.id) ? 'down' : null) : null);
        toast({ title: "Vote failed", description: "Could not cast your vote. Please try again.", variant: "destructive" });
    }
  };
  
  const formattedDate = discussion.createdAt ? formatDistanceToNow(new Date(discussion.createdAt), { addSuffix: true }) : 'N/A';

  return (
     <div className="discussion-card block bg-card/50 dark:bg-primary/10 rounded-xl p-5 border-l-4 border-accent transition-all duration-300 hover:bg-card hover:shadow-lg hover:-translate-y-1">
      <div className="flex gap-4">
          <div className="flex flex-col items-center space-y-1">
              <button
                  onClick={() => handleVote('upvote')}
                  className={cn('p-1.5 rounded-md transition-colors', {
                      'bg-green-100 text-green-600': userVote === 'up',
                      'hover:bg-muted': userVote !== 'up'
                  })}
              >
                  <ArrowUp className="h-4 w-4" />
              </button>
              <span className={cn('font-semibold text-sm', {
                'text-green-600': currentVote > 0,
                'text-red-600': currentVote < 0,
              })}>{currentVote}</span>
              <button
                  onClick={() => handleVote('downvote')}
                  className={cn('p-1.5 rounded-md transition-colors', {
                      'bg-red-100 text-red-600': userVote === 'down',
                      'hover:bg-muted': userVote !== 'down'
                  })}
              >
                  <ArrowDown className="h-4 w-4" />
              </button>
          </div>
          <div className="flex-1">
              <Link href={`/discussions/${discussion.id}`} className="cursor-pointer">
                  <div className="discussion-content mb-3">
                      <h3 className="discussion-title text-lg font-semibold text-foreground mb-2 hover:text-primary">{discussion.title}</h3>
                      <p className="discussion-text text-sm text-muted-foreground line-clamp-2">
                          {discussion.messages && discussion.messages.length > 0 ? discussion.messages[0].text : ''}
                      </p>
                  </div>
              </Link>
              <div className="discussion-meta flex justify-between items-center text-xs text-muted-foreground/80">
                  <div className="discussion-author flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={discussion.author.avatarUrl} alt={discussion.author.name} />
                        <AvatarFallback>{discussion.author.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span>{discussion.author.name}</span>
                  </div>
                  <div className="discussion-stats flex items-center gap-4">
                      <span className="stat flex items-center gap-1.5">
                          <MessageSquare className="h-4 w-4" />
                          <span>{discussion.messageCount} replies</span>
                      </span>
                      <span className="stat flex items-center gap-1.5">
                          <Clock className="h-4 w-4" />
                          <span>{formattedDate}</span>
                      </span>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
}

// src/components/discussion-card.tsx
"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { type Discussion } from "@/lib/types";
import { MessageSquare, Eye, ArrowUp, ArrowDown } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { Button } from "./ui/button";

interface DiscussionCardProps {
  discussion: Discussion;
}

export default function DiscussionCard({ discussion }: DiscussionCardProps) {
  const { t } = useTranslation();
  return (
    <div className="bg-card rounded-2xl p-6 shadow-lg border hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 group">
        <div className="flex gap-4">
            <div className="flex flex-col items-center gap-1">
                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:bg-accent/10 hover:text-accent">
                    <ArrowUp className="h-5 w-5" />
                </Button>
                <span className="font-bold text-lg text-accent">
                    {discussion.messageCount * 3}
                </span>
                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:bg-secondary/10 hover:text-secondary">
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

// src/app/discussions/page.tsx
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle, Search, Loader2, Filter, Clock, Flame, LineChart, HelpCircle, Book, User, Laptop, GraduationCap } from "lucide-react";
import DiscussionCard from "@/components/discussion-card";
import { useTranslation } from "@/hooks/use-translation";
import { getDiscussions, createDiscussion } from "@/lib/firestore-service";
import { type Discussion } from "@/lib/types";
import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";


type SortType = 'Latest' | 'Most Popular' | 'Trending' | 'Unanswered';

export default function DiscussionsPage() {
  const { t } = useTranslation();
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [originalDiscussions, setOriginalDiscussions] = useState<Discussion[]>([]);
  const [loading, setLoading] = useState(true);
  const [newDiscussion, setNewDiscussion] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeSort, setActiveSort] = useState<SortType>('Latest');

  const fetchDiscussions = useCallback(async () => {
    setLoading(true);
    try {
        const fetchedDiscussions = await getDiscussions();
        setOriginalDiscussions(fetchedDiscussions);
        setDiscussions(fetchedDiscussions); // Initially sorted by latest
    } catch (error) {
        console.error("Failed to fetch discussions", error);
    } finally {
        setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDiscussions();
  }, [fetchDiscussions]);

  const sortDiscussions = useCallback((sortType: SortType) => {
    let sortedDiscussions = [...originalDiscussions];
    switch (sortType) {
      case 'Most Popular':
      case 'Trending':
        sortedDiscussions.sort((a, b) => (b.votes || 0) - (a.votes || 0));
        break;
      case 'Unanswered':
        sortedDiscussions.sort((a, b) => a.messageCount - b.messageCount);
        break;
      case 'Latest':
      default:
         sortedDiscussions.sort((a, b) => {
            const dateA = a.createdAt ? new Date(a.createdAt as string).getTime() : 0;
            const dateB = b.createdAt ? new Date(b.createdAt as string).getTime() : 0;
            return dateB - dateA;
        });
        break;
    }
    setDiscussions(sortedDiscussions);
    setActiveSort(sortType);
  }, [originalDiscussions]);


  const handleCreateDiscussion = async () => {
    if (!isLoggedIn || !user) {
        toast({ title: "Please log in to start a discussion.", variant: "destructive" });
        return;
    }
    if (newDiscussion.trim().length < 10) {
        toast({ title: "Discussion message is too short.", variant: "destructive" });
        return;
    }

    setIsSubmitting(true);
    try {
        const newDiscussionId = await createDiscussion({
            // For simplicity, we'll use the first part of the message as the title
            title: newDiscussion.slice(0, 50) + (newDiscussion.length > 50 ? '...' : ''),
            category: 'General', // Default category
            message: newDiscussion,
            author: user,
        });
        toast({ title: "Success!", description: "Your discussion has been started." });
        setNewDiscussion('');
        await fetchDiscussions();
        
    } catch (error) {
        toast({ title: "Error", description: "Failed to start a new discussion. Please try again.", variant: "destructive" });
    } finally {
        setIsSubmitting(false);
    }
  };


  return (
    <div className="container mx-auto px-4 py-4">
      <section className="hero text-center mb-6 p-5 rounded-lg bg-card/80 backdrop-blur-sm shadow-sm">
        <h1 className="text-2xl font-bold font-headline tracking-tight text-primary mb-2">
          {t('discussions.title')}
        </h1>
        <p className="text-sm text-muted-foreground max-w-xl mx-auto">
          {t('discussions.description')}
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         {/* Filters Sidebar */}
        <aside className="col-span-1 md:sticky top-20 h-fit">
           <div className="bg-card rounded-lg p-4 shadow-sm border">
                <h3 className="text-base font-semibold mb-3 flex items-center gap-2"><Filter className="h-4 w-4 text-primary"/> Filter Discussions</h3>
                <div className="space-y-1">
                    <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10 data-[active=true]:bg-primary/10 data-[active=true]:text-primary" data-active={activeSort === 'Latest'} onClick={() => sortDiscussions('Latest')}>
                        <Clock className="mr-2 h-4 w-4"/> Latest
                    </Button>
                    <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10 data-[active=true]:bg-primary/10 data-[active=true]:text-primary" data-active={activeSort === 'Most Popular'} onClick={() => sortDiscussions('Most Popular')}>
                        <Flame className="mr-2 h-4 w-4"/> Most Popular
                    </Button>
                     <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10 data-[active=true]:bg-primary/10 data-[active=true]:text-primary" data-active={activeSort === 'Trending'} onClick={() => sortDiscussions('Trending')}>
                        <LineChart className="mr-2 h-4 w-4"/> Trending
                    </Button>
                     <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10 data-[active=true]:bg-primary/10 data-[active=true]:text-primary" data-active={activeSort === 'Unanswered'} onClick={() => sortDiscussions('Unanswered')}>
                        <HelpCircle className="mr-2 h-4 w-4"/> Unanswered
                    </Button>
                </div>
                 <h3 className="text-base font-semibold my-3 flex items-center gap-2"><Search className="h-4 w-4 text-primary"/> Categories</h3>
                 <div className="space-y-1">
                    <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10">
                        <Book className="mr-2 h-4 w-4"/> Study Tips
                    </Button>
                     <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10">
                        <User className="mr-2 h-4 w-4"/> Teaching Methods
                    </Button>
                     <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10">
                        <Laptop className="mr-2 h-4 w-4"/> Digital Tools
                    </Button>
                     <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10">
                        <GraduationCap className="mr-2 h-4 w-4"/> Curriculum
                    </Button>
                </div>
           </div>
        </aside>

        {/* Main Content */}
        <div className="col-span-1 md:col-span-3">
             {/* Create Discussion */}
            <div className="bg-card rounded-lg p-4 shadow-sm border mb-6">
                <h3 className="text-base font-semibold mb-2 flex items-center gap-2"><PlusCircle className="h-4 w-4 text-primary"/> Start a Discussion</h3>
                <Textarea 
                    placeholder="What's on your mind?"
                    className="min-h-[80px] mb-3"
                    value={newDiscussion}
                    onChange={(e) => setNewDiscussion(e.target.value)}
                    disabled={isSubmitting}
                />
                 <div className="flex justify-end">
                    <Button size="sm" onClick={handleCreateDiscussion} disabled={isSubmitting}>
                        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                        Post Discussion
                    </Button>
                 </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="h-8 w-8 animate-spin" />
                </div>
            ) : (
                <div className="space-y-4">
                    {discussions.map((discussion) => (
                        <DiscussionCard key={discussion.id} discussion={discussion} />
                    ))}
                    {discussions.length === 0 && (
                        <div className="text-center py-16 border-dashed border-2 rounded-lg col-span-full">
                            <h2 className="text-xl font-semibold">{t('discussions.no_discussions_title')}</h2>
                            <p className="text-muted-foreground mt-2">{t('discussions.no_discussions_description')}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
}

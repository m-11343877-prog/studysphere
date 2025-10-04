// src/app/discussions/page.tsx
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Loader2, Lightbulb, MessageSquare } from "lucide-react";
import DiscussionCard from "@/components/discussion-card";
import { useTranslation } from "@/hooks/use-translation";
import { getDiscussions, createDiscussion } from "@/lib/firestore-service";
import { type Discussion } from "@/lib/types";
import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";


type SortType = 'Latest' | 'Most Popular' | 'Trending' | 'Unanswered';

const Sidebar = () => (
    <div className="space-y-6">
        <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="text-xl font-bold mb-4 text-center">Collective Wisdom</h3>
            <div className="grid grid-cols-1 gap-3">
                {["Teaching Methods", "Study Techniques", "Digital Tools", "Classroom Resources", "Assessment Strategies"].map(category => (
                    <div key={category} className="bg-gradient-to-r from-accent to-pink-300 p-4 rounded-lg text-center font-semibold cursor-pointer transition-transform hover:-translate-y-1">
                        {category}
                    </div>
                ))}
            </div>
        </div>
        <div className="bg-gradient-to-br from-primary to-secondary text-white rounded-2xl p-6 text-center shadow-lg">
            <h3 className="text-xl font-bold mb-2">Share Your Idea</h3>
            <p className="opacity-90 mb-4 text-sm">Contribute to the community and help fellow educators grow.</p>
            <Button variant="outline" className="bg-white text-primary w-full hover:bg-white/90">
                <Lightbulb className="mr-2 h-4 w-4" /> Share Your Wisdom
            </Button>
        </div>
    </div>
);

export default function DiscussionsPage() {
  const { t } = useTranslation();
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [originalDiscussions, setOriginalDiscussions] = useState<Discussion[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchDiscussions = useCallback(async () => {
    setLoading(true);
    try {
        const fetchedDiscussions = await getDiscussions();
        setOriginalDiscussions(fetchedDiscussions);
        setDiscussions(fetchedDiscussions);
    } catch (error) {
        console.error("Failed to fetch discussions", error);
    } finally {
        setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDiscussions();
  }, [fetchDiscussions]);

  useEffect(() => {
    const filtered = originalDiscussions.filter(d => 
        d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (d.messages[0]?.text || '').toLowerCase().includes(searchTerm.toLowerCase())
    );
    setDiscussions(filtered);
  }, [searchTerm, originalDiscussions]);


  return (
    <div className="container mx-auto py-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <main className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-md">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold">Community Discussions</h2>
                     <Button className="bg-gradient-to-r from-primary to-secondary text-white rounded-lg">
                        <Plus className="mr-2 h-4 w-4"/> New Discussion
                    </Button>
                </div>
                
                <div className="mb-6 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input 
                        placeholder="Search discussions..."
                        className="pl-10 rounded-lg"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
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
                            <div className="text-center py-16">
                                <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
                                <h2 className="text-xl font-semibold mt-4">{t('discussions.no_discussions_title')}</h2>
                                <p className="text-muted-foreground mt-2">{t('discussions.no_discussions_description')}</p>
                            </div>
                        )}
                    </div>
                )}
            </main>
            <aside className="lg:col-span-1">
                <Sidebar/>
            </aside>
        </div>
    </div>
  );
}

// src/app/posts/page.tsx
"use client";

import { useState, useEffect } from 'react';
import type { Post } from '@/lib/types';
import PostCard from '@/components/post-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/hooks/use-translation';
import { Plus, Search, Loader2 } from 'lucide-react';
import ContentModerationForm from '@/components/content-moderation-form';
import { getPosts } from '@/lib/firestore-service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from '@/lib/utils';


export default function PostsPage() {
    const { t } = useTranslation();
    const [posts, setPosts] = useState<Post[]>([]);
    const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState<'all' | 'method' | 'knowledge'>('all');
    const [isFormOpen, setIsFormOpen] = useState(false);


    const fetchPosts = async () => {
        setLoading(true);
        try {
            const fetchedPosts = await getPosts();
            setPosts(fetchedPosts);
            setFilteredPosts(fetchedPosts);
        } catch (error) {
            console.error("Failed to fetch posts:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    useEffect(() => {
        let currentPosts = posts;

        if (activeFilter !== 'all') {
            currentPosts = currentPosts.filter(post => post.type === activeFilter);
        }

        if (searchTerm) {
            currentPosts = currentPosts.filter(post => 
                post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                post.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                post.gradeLevel.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredPosts(currentPosts);
    }, [searchTerm, activeFilter, posts]);


    return (
        <div className="container mx-auto px-4 py-4">
            <section className="hero text-center mb-6 p-5 rounded-lg bg-card/80 backdrop-blur-sm shadow-sm relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 -z-10"></div>
                <h1 className="text-2xl font-bold font-headline tracking-tight text-primary mb-2">
                  {t('share.title')}
                </h1>
                <p className="text-sm text-muted-foreground max-w-xl mx-auto">
                  {t('share.description')}
                </p>
            </section>

            <div className="max-w-xl mx-auto relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Search for keywords, subjects, or grade levels..."
                    className="w-full rounded-lg p-2 pl-9 text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="flex justify-center gap-2 mb-6">
                 <Button size="sm" variant={activeFilter === 'all' ? 'default' : 'outline'} onClick={() => setActiveFilter('all')}>All</Button>
                 <Button size="sm" variant={activeFilter === 'method' ? 'default' : 'outline'} onClick={() => setActiveFilter('method')}>Teaching Methods</Button>
                 <Button size="sm" variant={activeFilter === 'knowledge' ? 'default' : 'outline'} onClick={() => setActiveFilter('knowledge')}>Knowledge</Button>
            </div>

            <Accordion type="single" collapsible value={isFormOpen ? "item-1" : ""} onValueChange={(value) => setIsFormOpen(!!value)} className="w-full mb-6">
              <AccordionItem value="item-1" className="border-none">
                <AccordionContent>
                  <ContentModerationForm onPostCreated={() => {
                      fetchPosts();
                      setIsFormOpen(false);
                  }} />
                </AccordionContent>
              </AccordionItem>
            </Accordion>


            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="space-y-3">
                            <Skeleton className="h-32 w-full" />
                            <Skeleton className="h-5 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    ))}
                </div>
            ) : filteredPosts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filteredPosts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 border-dashed border-2 rounded-lg">
                    <h2 className="text-xl font-semibold">{t('home.no_posts_found_title')}</h2>
                    <p className="text-muted-foreground mt-2">{t('home.no_posts_found_description')}</p>
                </div>
            )}

            {!isFormOpen && (
                 <button 
                    onClick={() => setIsFormOpen(true)}
                    className="fixed bottom-4 right-4 h-12 w-12 rounded-full bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center shadow-lg transition-transform hover:scale-110"
                >
                    <Plus className="h-6 w-6"/>
                 </button>
            )}
        </div>
    );
}

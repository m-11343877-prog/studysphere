// src/app/posts/page.tsx
"use client";

import { useState, useEffect } from 'react';
import type { Post } from '@/lib/types';
import PostCard from '@/components/post-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/hooks/use-translation';
import { PlusCircle, Loader2 } from 'lucide-react';
import ContentModerationForm from '@/components/content-moderation-form';
import { getPosts } from '@/lib/firestore-service';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"


export default function PostsPage() {
    const { t } = useTranslation();
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPosts = async () => {
        setLoading(true);
        try {
            const fetchedPosts = await getPosts();
            setPosts(fetchedPosts);
        } catch (error) {
            console.error("Failed to fetch posts:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    return (
        <div className="container mx-auto px-4 py-8">
            <section className="hero text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary mb-4">
                  {t('share.title')}
                </h1>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  {t('share.description')}
                </p>
            </section>

             <Accordion type="single" collapsible className="w-full mb-12">
              <AccordionItem value="item-1">
                <AccordionTrigger>
                   <div className="flex items-center gap-2 text-lg font-semibold">
                     <PlusCircle className="h-5 w-5 text-primary"/> 
                     <span>Share a New Post</span>
                   </div>
                </AccordionTrigger>
                <AccordionContent>
                  <ContentModerationForm onPostCreated={fetchPosts} />
                </AccordionContent>
              </AccordionItem>
            </Accordion>


            <h2 className="text-3xl font-bold font-headline mb-8 text-center">All Contributions</h2>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="space-y-4">
                            <Skeleton className="h-48 w-full" />
                            <Skeleton className="h-6 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    ))}
                </div>
            ) : posts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 border-dashed border-2 rounded-lg">
                    <h2 className="text-xl font-semibold">{t('home.no_posts_found_title')}</h2>
                    <p className="text-muted-foreground mt-2">{t('home.no_posts_found_description')}</p>
                </div>
            )}
        </div>
    );
}

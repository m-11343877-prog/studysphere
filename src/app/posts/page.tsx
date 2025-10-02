// src/app/posts/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { getPosts } from '@/lib/firestore-service';
import type { Post } from '@/lib/types';
import PostCard from '@/components/post-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/hooks/use-translation';
import { Input } from '@/components/ui/input';
import { Search, Lightbulb, ShareAlt, PaperPlane } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function PostsPage() {
    const { t } = useTranslation();
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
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
        fetchPosts();
    }, []);

    return (
        <div className="container mx-auto px-4 py-8">
             <div className="bg-grid"></div>
            <div className="bg-blob blob-1"></div>
            <div className="bg-blob blob-2"></div>
            <div className="bg-blob blob-3"></div>

            <section className="hero text-center py-20 px-4">
                <h1 
                    className="text-5xl md:text-7xl font-extrabold mb-4 font-headline gradient-text !leading-tight tracking-tighter" 
                    style={{textShadow: "0 0 40px hsla(var(--primary), 0.4)"}}
                >
                    Collective Wisdom
                </h1>
                <h2 className="text-2xl text-muted-foreground mb-8 font-medium">
                    Innovative methods and shared knowledge.
                </h2>
            </section>
            
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <Card className="hover:transform-none">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3 text-3xl">
                            <Lightbulb className="text-primary h-8 w-8" />
                            Explore Wisdom
                        </CardTitle>
                        <CardDescription className="text-base">
                            Discover innovative teaching methods and a wealth of knowledge shared by educators and students.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-3">
                            <div className="category-badge">Teaching Methods</div>
                            <div className="category-badge">Study Techniques</div>
                            <div className="category-badge">Digital Tools</div>
                            <div className="category-badge">Assessment</div>
                            <div className="category-badge">Curriculum Design</div>
                        </div>
                    </CardContent>
                </Card>
                 <Card className="hover:transform-none">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3 text-3xl">
                            <ShareAlt className="text-primary h-8 w-8" />
                            Share Your Idea
                        </CardTitle>
                        <CardDescription className="text-base">
                            Contribute to the community by sharing your knowledge and experiences with fellow educators and learners.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                       <div className="share-box p-6 rounded-2xl bg-muted/50 border border-primary/20">
                            <h4 className="text-xl font-semibold mb-2">Share Your Wisdom</h4>
                            <p className="text-muted-foreground mb-4">Help others learn from your experiences and insights. Your contribution matters!</p>
                            <Button asChild>
                                <Link href="/share">
                                    <PaperPlane className="mr-2 h-4 w-4" />
                                    Share Your Idea
                                </Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </section>


            <div className="mb-8 flex flex-col md:flex-row gap-4 items-center sticky top-20 bg-background/80 backdrop-blur-sm py-4 z-10 rounded-xl px-4 border">
                <div className="relative w-full md:flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder={t('home.search_placeholder_new')} className="pl-12 rounded-full py-6" />
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <Select>
                        <SelectTrigger className="w-full md:w-[180px] rounded-full py-6">
                            <SelectValue placeholder={t('share_form.subject_placeholder')} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Subjects</SelectItem>
                            <SelectItem value="mathematics">{t('share_form.subjects.mathematics')}</SelectItem>
                            <SelectItem value="science">{t('share_form.subjects.science')}</SelectItem>
                            <SelectItem value="history">{t('share_form.subjects.history')}</SelectItem>
                            <SelectItem value="language">{t('share_form.subjects.language')}</SelectItem>
                            <SelectItem value="other">{t('share_form.subjects.other')}</SelectItem>
                        </SelectContent>
                    </Select>
                     <Select>
                        <SelectTrigger className="w-full md:w-[180px] rounded-full py-6">
                            <SelectValue placeholder={t('share_form.type_placeholder')} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Types</SelectItem>
                             <SelectItem value="knowledge">{t('share_form.types.knowledge')}</SelectItem>
                             <SelectItem value="method">{t('share_form.types.method')}</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Card key={i} className="rounded-2xl shadow-lg">
                        <Skeleton className="h-48 w-full" />
                        <div className="p-6 space-y-4">
                            <Skeleton className="h-4 w-1/2" />
                            <Skeleton className="h-6 w-3/4" />
                            <div className="flex items-center gap-3">
                            <Skeleton className="h-10 w-10 rounded-full" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-3 w-16" />
                            </div>
                            </div>
                        </div>
                        </Card>
                    ))}
                </div>
            ) : (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map(post => <PostCard key={post.id} post={post} />)}
                </div>
            )}
        </div>
    );
}

const CategoryBadge = ({children}: {children: React.ReactNode}) => (
    <div className="px-4 py-2 bg-primary/10 text-primary rounded-full font-medium cursor-pointer transition-all hover:bg-primary/20 hover:-translate-y-0.5">
        {children}
    </div>
)

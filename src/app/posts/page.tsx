// src/app/posts/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { getPosts } from '@/lib/firestore-service';
import type { Post } from '@/lib/types';
import PostCard from '@/components/post-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/hooks/use-translation';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
            <header className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight gradient-text mb-4">
                    Explore Collective Wisdom
                </h1>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                    Discover innovative teaching methods and a wealth of knowledge shared by educators and students from across Malaysia.
                </p>
            </header>

            <div className="mb-8 flex flex-col md:flex-row gap-4 items-center sticky top-20 bg-background/80 backdrop-blur-sm py-4 z-10">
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

// src/app/posts/page.tsx
"use client";

import { useState, useEffect } from 'react';
import type { Post } from '@/lib/types';
import PostCard from '@/components/post-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/hooks/use-translation';
import { Input } from '@/components/ui/input';
import { Search, Lightbulb, Share2, PaperPlane, BookOpen, User, Users, LineChart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const StatCard = ({ title, value, icon: Icon }: { title: string, value: string, icon: React.ElementType }) => {
    return (
        <div className="stat-card bg-card p-6 rounded-2xl text-center shadow-lg border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
             <div className="stat-number text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">{value}</div>
             <div className="stat-label text-muted-foreground flex items-center justify-center gap-2">
                <Icon className="h-4 w-4"/>
                <span>{title}</span>
            </div>
        </div>
    )
}


export default function PostsPage() {
    const { t } = useTranslation();
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            try {
                // Mock fetching posts. In a real app, this would be an API call.
                // const fetchedPosts = await getPosts();
                // setPosts(fetchedPosts);
                 setTimeout(() => setLoading(false), 1000);
            } catch (error) {
                console.error("Failed to fetch posts:", error);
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
                    className="text-6xl md:text-7xl font-extrabold mb-4 font-headline gradient-text !leading-tight tracking-tighter" 
                    style={{textShadow: "0 0 40px hsla(var(--primary), 0.4)"}}
                >
                    StudySphere
                </h1>
                <h2 className="text-2xl text-muted-foreground mb-8 font-medium">
                    Collective Wisdom
                </h2>
                <p className="text-lg max-w-3xl mx-auto text-muted-foreground">Innovative methods and shared knowledge.</p>
            </section>
            
             <div className="stats grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                <StatCard title="Active Members" value="5,280+" icon={Users} />
                <StatCard title="Resources Shared" value="1,240+" icon={BookOpen} />
                <StatCard title="Discussions" value="890+" icon={PaperPlane}/>
                <StatCard title="Expert Contributors" value="320+" icon={User}/>
             </div>


            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <Card className="hover:transform-none shadow-2xl">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3 text-3xl">
                            <Lightbulb className="text-primary h-8 w-8" />
                            Explore Wisdom
                        </CardTitle>
                        <CardDescription className="text-base pt-2">
                            Discover innovative teaching methods and a wealth of knowledge shared by educators and students.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-3">
                            <CategoryBadge>Teaching Methods</CategoryBadge>
                            <CategoryBadge>Study Techniques</CategoryBadge>
                            <CategoryBadge>Digital Tools</CategoryBadge>
                            <CategoryBadge>Assessment</CategoryBadge>
                            <CategoryBadge>Curriculum Design</CategoryBadge>
                        </div>
                         <Button variant="outline" className="mt-6 rounded-full py-6 px-8 border-accent text-accent hover:bg-accent/10 hover:text-accent">
                           <Search className="mr-2 h-4 w-4" /> Browse Resources
                        </Button>
                    </CardContent>
                </Card>
                 <Card className="hover:transform-none shadow-2xl">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3 text-3xl">
                            <Share2 className="text-primary h-8 w-8" />
                            Share Your Idea
                        </CardTitle>
                        <CardDescription className="text-base pt-2">
                            Contribute to the community by sharing your knowledge and experiences with fellow educators and learners.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                       <div className="share-box p-6 rounded-2xl bg-muted/50 border border-primary/20">
                            <h4 className="text-xl font-semibold mb-2">Share Your Wisdom</h4>
                            <p className="text-muted-foreground mb-4">Help others learn from your experiences and insights. Your contribution matters!</p>
                            <Button asChild className="rounded-full py-6 px-8">
                                <Link href="/share">
                                    <PaperPlane className="mr-2 h-4 w-4" />
                                    Share Your Idea
                                </Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}

const CategoryBadge = ({children}: {children: React.ReactNode}) => (
    <div className="px-5 py-2.5 bg-primary/10 text-primary rounded-full font-medium cursor-pointer transition-all hover:bg-primary/20 hover:-translate-y-0.5 border border-primary/20">
        {children}
    </div>
)


// src/app/page.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Users, MessageSquare, BrainCircuit } from "lucide-react";
import PostCard from "@/components/post-card";
import { useTranslation } from "@/hooks/use-translation";
import Link from "next/link";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState, useEffect } from "react";
import { getPosts } from "@/lib/firestore-service";
import type { Post } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<'community' | 'discussions' | 'wisdom'>('community');
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
        setLoading(true);
        try {
            const fetchedPosts = await getPosts(3); // Fetch a few for display
            setPosts(fetchedPosts);
        } catch (error) {
            console.error("Failed to fetch posts:", error);
        } finally {
            setLoading(false);
        }
    }
    fetchPosts();
  }, []);

  return (
    <div className="container mx-auto">
      <main>
        <section className="py-16 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-headline gradient-text">
                Connect, Learn & Grow Together
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Join Malaysia's largest educational community of students and teachers sharing knowledge and experiences.
            </p>
            <div className="max-w-2xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Search for keywords, subjects, or topics..."
                    className="w-full rounded-full p-6 pl-12 shadow-lg"
                />
            </div>
        </section>

        <section className="mb-12">
            <div className="flex justify-center gap-2 md:gap-4 p-1 rounded-full bg-muted border">
                <button 
                    className={`px-4 py-2 md:px-6 md:py-3 font-semibold rounded-full transition-all text-sm md:text-base ${filter === 'community' ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground'}`}
                    onClick={() => setFilter('community')}
                >
                    <Users className="inline-block mr-2 h-4 w-4" />
                    Community Members
                </button>
                <button 
                    className={`px-4 py-2 md:px-6 md:py-3 font-semibold rounded-full transition-all text-sm md:text-base ${filter === 'discussions' ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground'}`}
                    onClick={() => setFilter('discussions')}
                >
                    <MessageSquare className="inline-block mr-2 h-4 w-4" />
                    Discussions
                </button>
                 <button 
                    className={`px-4 py-2 md:px-6 md:py-3 font-semibold rounded-full transition-all text-sm md:text-base ${filter === 'wisdom' ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground'}`}
                    onClick={() => setFilter('wisdom')}
                >
                    <BrainCircuit className="inline-block mr-2 h-4 w-4" />
                    Collective Wisdom
                </button>
            </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="col-span-1 md:col-span-2 lg:col-span-3">
                <CardHeader>
                    <CardTitle>Welcome to EduNation Connect!</CardTitle>
                    <CardDescription>A collaborative platform for Malaysian students and educators.</CardDescription>
                </CardHeader>
            </Card>

            {loading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="rounded-2xl">
                  <Skeleton className="h-48 w-full" />
                  <div className="p-4 space-y-3">
                    <Skeleton className="h-8 w-3/4" />
                    <div className="flex items-center gap-2">
                      <Skeleton className="h-8 w-8 rounded-full" />
                      <div className="space-y-1">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-3 w-16" />
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))
            )}
        </section>

        <footer className="mt-16 py-8 border-t">
          <div className="container mx-auto text-center text-muted-foreground">
            &copy; {new Date().getFullYear()} EduNation Connect. All rights reserved.
          </div>
        </footer>
      </main>
    </div>
  );
}

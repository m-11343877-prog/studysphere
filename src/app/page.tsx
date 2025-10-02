
// src/app/page.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Users, MessageSquare, BrainCircuit, Lightbulb } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import Link from "next/link";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent
} from "@/components/ui/card";
import { useState, useEffect } from "react";
import { getPosts, getUsers, getDiscussions } from "@/lib/firestore-service";
import type { Post, User, Discussion } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<'community' | 'discussions' | 'wisdom'>('community');
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [discussions, setDiscussions] = useState<Discussion[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
        setLoading(true);
        try {
            const [fetchedPosts, fetchedUsers, fetchedDiscussions] = await Promise.all([
              getPosts(3),
              getUsers(),
              getDiscussions(),
            ]);
            setPosts(fetchedPosts);
            setUsers(fetchedUsers.slice(0, 3));
            setDiscussions(fetchedDiscussions.slice(0, 2));

        } catch (error) {
            console.error("Failed to fetch page data:", error);
        } finally {
            setLoading(false);
        }
    }
    fetchData();
  }, []);

  return (
    <div className="container mx-auto">
      {/* Background Blobs */}
      <div className="fixed top-[-200px] right-[-200px] w-[600px] h-[600px] rounded-full bg-primary/20 blur-3xl opacity-50 -z-10 animate-pulse"></div>
      <div className="fixed bottom-[-150px] left-[-150px] w-[500px] h-[500px] rounded-full bg-accent/20 blur-3xl opacity-50 -z-10 animate-pulse animation-delay-[-5s]"></div>
      <div className="fixed top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-secondary/20 blur-3xl opacity-40 -z-10 animate-pulse animation-delay-[-10s]"></div>


      <main>
        <section className="py-20 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 font-headline gradient-text !leading-tight">
                Connect, Learn & Grow Together
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Join Malaysia's largest educational community of students and teachers sharing knowledge and experiences.
            </p>
            <div className="max-w-2xl mx-auto relative">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Search for keywords, subjects, or topics..."
                    className="w-full rounded-full p-7 pl-16 shadow-lg text-lg bg-card/80 backdrop-blur-sm"
                />
            </div>
        </section>

        <section className="mb-12">
            <div className="flex justify-center gap-4 p-1">
                <button 
                    className={`px-8 py-3.5 font-semibold rounded-full transition-all text-base ${filter === 'community' ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg' : 'text-muted-foreground bg-card'}`}
                    onClick={() => setFilter('community')}
                >
                    Community Members
                </button>
                <button 
                    className={`px-8 py-3.5 font-semibold rounded-full transition-all text-base ${filter === 'discussions' ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg' : 'text-muted-foreground bg-card'}`}
                    onClick={() => setFilter('discussions')}
                >
                    Discussions
                </button>
                 <button 
                    className={`px-8 py-3.5 font-semibold rounded-full transition-all text-base ${filter === 'wisdom' ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg' : 'text-muted-foreground bg-card'}`}
                    onClick={() => setFilter('wisdom')}
                >
                    Collective Wisdom
                </button>
            </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Community Members Card */}
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl"><Users className="text-primary"/>Community Members</CardTitle>
                <CardDescription>Find and connect with other students and teachers.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {loading ? Array.from({length: 3}).map((_, i) => <Skeleton key={i} className="h-16 w-full"/>) :
                  users.map(user => (
                    <div key={user.id} className="flex items-center gap-4 p-2 rounded-lg transition-colors hover:bg-muted">
                        <Avatar className="h-12 w-12 border-2 border-primary/50">
                            <AvatarImage src={user.avatarUrl} alt={user.displayName} />
                            <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h4 className="font-semibold">{user.displayName}</h4>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                        <Button variant="outline" size="sm" className="ml-auto rounded-full" asChild>
                          <Link href={`/profile/${user.id}`}>View</Link>
                        </Button>
                    </div>
                  ))
                }
                 <div className="text-center pt-4">
                    <Button asChild>
                        <Link href="/people">View All Members</Link>
                    </Button>
                </div>
              </CardContent>
            </Card>

            {/* Discussions Card */}
            <Card className="col-span-1">
               <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl"><MessageSquare className="text-primary"/>Community Discussions</CardTitle>
                <CardDescription>Ask questions and share your thoughts.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {loading ? Array.from({length: 2}).map((_, i) => <Skeleton key={i} className="h-24 w-full"/>) :
                  discussions.map(discussion => (
                    <div key={discussion.id} className="p-4 rounded-lg border transition-colors hover:border-primary/50">
                        <h4 className="font-semibold line-clamp-1">{discussion.title}</h4>
                        <p className="text-sm text-muted-foreground">by {discussion.author.name}</p>
                        <div className="flex gap-4 text-xs mt-2 text-muted-foreground">
                            <span>{discussion.messageCount} replies</span>
                            <span>{discussion.lastActivity as string}</span>
                        </div>
                    </div>
                  ))
                }
                 <div className="text-center pt-4">
                    <Button asChild>
                        <Link href="/discussions/new"><PlusCircle className="mr-2 h-4 w-4" /> New Discussion</Link>
                    </Button>
                </div>
              </CardContent>
            </Card>

            {/* Collective Wisdom Card */}
            <Card className="col-span-1">
               <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl"><BrainCircuit className="text-primary"/>Collective Wisdom</CardTitle>
                <CardDescription>Innovative methods and shared knowledge.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Teaching Methods</Badge>
                    <Badge variant="outline">Study Techniques</Badge>
                    <Badge variant="outline">Digital Tools</Badge>
                    <Badge variant="outline">Assessment</Badge>
                </div>
                <div className="p-4 rounded-lg bg-muted border border-primary/20 text-center">
                    <Lightbulb className="mx-auto h-8 w-8 text-primary mb-2"/>
                    <h4 className="font-semibold mb-1">Share Your Idea</h4>
                    <p className="text-sm text-muted-foreground mb-4">Contribute to the community.</p>
                    <Button size="sm" asChild>
                        <Link href="/share">Share Your Wisdom</Link>
                    </Button>
                </div>
              </CardContent>
            </Card>
        </section>

        <footer className="mt-16 py-8 border-t bg-card">
          <div className="container mx-auto">
             <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1">
                    <Logo />
                    <p className="text-muted-foreground mt-2 text-sm">Connecting students and educators across Malaysia.</p>
                </div>
                <div className="col-span-1">
                  <h3 className="font-semibold mb-2">Quick Links</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li><Link href="/discussions" className="hover:text-primary">Discussions</Link></li>
                    <li><Link href="/leaderboard" className="hover:text-primary">Leaderboard</Link></li>
                    <li><Link href="/people" className="hover:text-primary">People</Link></li>
                  </ul>
                </div>
                <div className="col-span-1">
                   <h3 className="font-semibold mb-2">Support</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li><Link href="#" className="hover:text-primary">Help Center</Link></li>
                    <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
                    <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
                  </ul>
                </div>
                 <div className="col-span-1">
                    <h3 className="font-semibold mb-2">Connect</h3>
                     <div className="flex gap-4">
                        {/* Social Icons */}
                    </div>
                </div>
             </div>
             <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} StudySphere. All rights reserved.
             </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

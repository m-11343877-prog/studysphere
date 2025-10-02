// src/app/page.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Users, MessageSquare, BrainCircuit, Lightbulb, PlusCircle } from "lucide-react";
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
import Logo from '@/components/layout/logo';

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
      <div className="bg-grid"></div>
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blob blob-3"></div>

      <main>
        <section className="hero">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 font-headline gradient-text !leading-tight">
                Connect, Learn & Grow Together
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Join Malaysia's largest educational community of students and teachers sharing knowledge and experiences.
            </p>
            <div className="search-bar">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Search for keywords, subjects, or topics..."
                    className="w-full rounded-full p-7 pl-16 shadow-lg text-lg bg-card/80 backdrop-blur-sm"
                />
            </div>
        </section>

        <section className="mb-12">
            <div className="tabs flex justify-center gap-4 p-1">
                <button 
                    className={`tab px-8 py-3.5 font-semibold rounded-full transition-all text-base ${filter === 'community' ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg' : 'text-muted-foreground bg-card'}`}
                    onClick={() => setFilter('community')}
                >
                    Community Members
                </button>
                <button 
                    className={`tab px-8 py-3.5 font-semibold rounded-full transition-all text-base ${filter === 'discussions' ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg' : 'text-muted-foreground bg-card'}`}
                    onClick={() => setFilter('discussions')}
                >
                    Discussions
                </button>
                 <button 
                    className={`tab px-8 py-3.5 font-semibold rounded-full transition-all text-base ${filter === 'wisdom' ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg' : 'text-muted-foreground bg-card'}`}
                    onClick={() => setFilter('wisdom')}
                >
                    Collective Wisdom
                </button>
            </div>
        </section>

        <section className="content-grid">
            {/* Community Members Card */}
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl"><Users className="text-primary"/>Community Members</CardTitle>
                <CardDescription>Find and connect with other students and teachers.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {loading ? Array.from({length: 3}).map((_, i) => <Skeleton key={i} className="h-16 w-full"/>) :
                  users.map(user => (
                    <div key={user.id} className="user-item flex items-center gap-4 p-2 rounded-lg transition-colors hover:bg-muted">
                        <Avatar className="user-avatar h-12 w-12 border-2 border-primary/50">
                            <AvatarImage src={user.avatarUrl} alt={user.displayName} />
                            <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="user-info">
                            <h4 className="font-semibold">{user.displayName}</h4>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                        <Button variant="outline" size="sm" className="btn btn-outline ml-auto rounded-full" asChild>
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
                    <div key={discussion.id} className="discussion-item p-4 rounded-lg border transition-colors hover:border-primary/50">
                        <h4 className="discussion-title font-semibold line-clamp-1">{discussion.title}</h4>
                        <p className="discussion-meta text-sm text-muted-foreground">by {discussion.author.name}</p>
                        <div className="discussion-stats flex gap-4 text-xs mt-2 text-muted-foreground">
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
                 <div className="wisdom-categories flex flex-wrap gap-2">
                    <Badge variant="outline" className="category">Teaching Methods</Badge>
                    <Badge variant="outline" className="category">Study Techniques</Badge>
                    <Badge variant="outline" className="category">Digital Tools</Badge>
                    <Badge variant="outline" className="category">Assessment</Badge>
                </div>
                <div className="share-box p-4 rounded-lg bg-muted border border-primary/20 text-center">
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

        <footer className="footer mt-16 py-8 border-t bg-card">
          <div className="footer-content container mx-auto">
             <div className="footer-section grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1">
                    <Logo />
                    <p className="text-muted-foreground mt-2 text-sm">Connecting students and educators across Malaysia.</p>
                </div>
                <div className="footer-section col-span-1">
                  <h3 className="font-semibold mb-2">Quick Links</h3>
                  <ul className="footer-links space-y-1 text-sm text-muted-foreground">
                    <li><Link href="/discussions" className="hover:text-primary">Discussions</Link></li>
                    <li><Link href="/leaderboard" className="hover:text-primary">Leaderboard</Link></li>
                    <li><Link href="/people" className="hover:text-primary">People</Link></li>
                  </ul>
                </div>
                <div className="footer-section col-span-1">
                   <h3 className="font-semibold mb-2">Support</h3>
                  <ul className="footer-links space-y-1 text-sm text-muted-foreground">
                    <li><Link href="#" className="hover:text-primary">Help Center</Link></li>
                    <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
                    <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
                  </ul>
                </div>
                 <div className="footer-section col-span-1">
                    <h3 className="font-semibold mb-2">Connect</h3>
                     <div className="social-links flex gap-4">
                        {/* Social Icons */}
                    </div>
                </div>
             </div>
             <div className="copyright mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} StudySphere. All rights reserved.
             </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

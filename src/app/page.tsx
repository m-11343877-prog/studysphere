// src/app/page.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Users, MessageSquare, BrainCircuit, Lightbulb, PlusCircle, Facebook, Twitter, Instagram, Linkedin, ChevronRight, LayoutGrid } from "lucide-react";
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
import DashboardPage from "./dashboard/page";

export default function Home() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<'community' | 'discussions' | 'dashboard'>('community');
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
        <section className="hero text-center py-20 px-4">
            <h1 className="text-5xl md:text-6xl font-extrabold mb-5 font-headline gradient-text !leading-tight tracking-tighter" style={{textShadow: "0 0 40px hsla(var(--primary), 0.4)"}}>
                Connect, Learn & Grow Together
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto">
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
                    className={`tab px-8 py-3.5 font-semibold rounded-full transition-all text-base ${filter === 'dashboard' ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg' : 'text-muted-foreground bg-card'}`}
                    onClick={() => setFilter('dashboard')}
                >
                    Dashboard
                </button>
            </div>
        </section>

        {filter !== 'dashboard' ? (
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
                      <div key={user.id} className="user-item flex items-center gap-4 p-3 rounded-lg transition-colors hover:bg-muted">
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
                  <div className="share-box p-4 rounded-lg bg-muted/50 border border-primary/20 text-center">
                      <Lightbulb className="mx-auto h-8 w-8 text-primary mb-2"/>
                      <h4 className="font-semibold mb-1">Share Your Idea</h4>
                      <p className="text-sm text-muted-foreground mb-4">Contribute to the community.</p>
                      <Button size="sm" asChild>
                          <Link href="/posts">Share Your Wisdom</Link>
                      </Button>
                  </div>
                </CardContent>
              </Card>
          </section>
        ) : (
          <section>
              <DashboardPage />
          </section>
        )}
        
      </main>
      <footer className="bg-card border-t mt-20">
        <div className="container mx-auto py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                <div className="footer-section col-span-1 md:col-span-2 lg:col-span-1">
                    <Logo />
                    <p className="text-muted-foreground mt-4 text-sm">Connecting students and educators across Malaysia to foster collaboration and knowledge sharing.</p>
                    <div className="social-links flex gap-3 mt-6">
                        <Link href="#" className="social-link"><Facebook className="h-5 w-5"/></Link>
                        <Link href="#" className="social-link"><Twitter className="h-5 w-5"/></Link>
                        <Link href="#" className="social-link"><Instagram className="h-5 w-5"/></Link>
                        <Link href="#" className="social-link"><Linkedin className="h-5 w-5"/></Link>
                    </div>
                </div>
                <div className="footer-section">
                    <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
                    <ul className="footer-links space-y-3 text-sm text-muted-foreground">
                        <li><Link href="/discussions" className="hover:text-primary flex items-center gap-2"><ChevronRight className="h-4 w-4"/>Discussions</Link></li>
                        <li><Link href="/leaderboard" className="hover:text-primary flex items-center gap-2"><ChevronRight className="h-4 w-4"/>Leaderboard</Link></li>
                        <li><Link href="/people" className="hover:text-primary flex items-center gap-2"><ChevronRight className="h-4 w-4"/>Community</Link></li>
                        <li><Link href="/posts" className="hover:text-primary flex items-center gap-2"><ChevronRight className="h-4 w-4"/>Resources</Link></li>
                    </ul>
                </div>
                <div className="footer-section">
                   <h3 className="font-semibold mb-4 text-lg">Support</h3>
                  <ul className="footer-links space-y-3 text-sm text-muted-foreground">
                    <li><Link href="#" className="hover:text-primary flex items-center gap-2"><ChevronRight className="h-4 w-4"/>Help Center</Link></li>
                    <li><Link href="#" className="hover:text-primary flex items-center gap-2"><ChevronRight className="h-4 w-4"/>Privacy Policy</Link></li>
                    <li><Link href="#" className="hover:text-primary flex items-center gap-2"><ChevronRight className="h-4 w-4"/>Terms of Service</Link></li>
                  </ul>
                </div>
                 <div className="footer-section">
                    <h3 className="font-semibold mb-4 text-lg">Connect</h3>
                     <p className="text-sm text-muted-foreground">Stay up to date with the latest news and updates.</p>
                </div>
             </div>
             <div className="copyright mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} StudySphere. All rights reserved.
             </div>
          </div>
        </footer>
    </div>
  );
}

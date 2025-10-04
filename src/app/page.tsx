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
    <div className="container mx-auto py-4">
      <main>
        <section className="hero text-center py-12 px-4 mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 font-headline text-primary !leading-tight tracking-tight">
                Connect, Learn & Grow Together
            </h1>
            <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join Malaysia's largest educational community of students and teachers sharing knowledge and experiences.
            </p>
            <div className="max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Search for keywords, subjects, or topics..."
                    className="w-full rounded-lg py-6 pl-12 shadow-sm text-base bg-card/80 backdrop-blur-sm"
                />
            </div>
        </section>

        <section className="mb-8">
            <div className="tabs flex justify-center gap-2 p-1">
                <Button 
                    variant={filter === 'community' ? 'default' : 'secondary'}
                    onClick={() => setFilter('community')}
                >
                    Community Members
                </Button>
                <Button 
                    variant={filter === 'discussions' ? 'default' : 'secondary'}
                    onClick={() => setFilter('discussions')}
                >
                    Discussions
                </Button>
                 <Button 
                    variant={filter === 'dashboard' ? 'default' : 'secondary'}
                    onClick={() => setFilter('dashboard')}
                >
                    Dashboard
                </Button>
            </div>
        </section>

        {filter !== 'dashboard' ? (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Community Members Card */}
              <Card className="col-span-1 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg"><Users className="text-primary"/>Community Members</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {loading ? Array.from({length: 3}).map((_, i) => <Skeleton key={i} className="h-12 w-full"/>) :
                    users.map(user => (
                      <div key={user.id} className="user-item flex items-center gap-3 p-2 rounded-md transition-colors hover:bg-muted">
                          <Avatar className="user-avatar h-9 w-9 border-2 border-primary/50">
                              <AvatarImage src={user.avatarUrl} alt={user.displayName} />
                              <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="user-info">
                              <h4 className="font-semibold text-sm">{user.displayName}</h4>
                              <p className="text-xs text-muted-foreground">{user.email}</p>
                          </div>
                          <Button variant="outline" size="sm" className="btn btn-outline ml-auto rounded-md text-xs h-8" asChild>
                            <Link href={`/profile/${user.id}`}>View</Link>
                          </Button>
                      </div>
                    ))
                  }
                   <div className="text-center pt-2">
                      <Button asChild size="sm">
                          <Link href="/people">View All Members</Link>
                      </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Discussions Card */}
              <Card className="col-span-1 shadow-sm">
                 <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg"><MessageSquare className="text-primary"/>Community Discussions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {loading ? Array.from({length: 2}).map((_, i) => <Skeleton key={i} className="h-20 w-full"/>) :
                    discussions.map(discussion => (
                      <div key={discussion.id} className="discussion-item p-3 rounded-md border transition-colors hover:border-primary/50">
                          <h4 className="discussion-title font-semibold line-clamp-1 text-sm">{discussion.title}</h4>
                          <p className="discussion-meta text-xs text-muted-foreground">by {discussion.author.name}</p>
                          <div className="discussion-stats flex gap-3 text-xs mt-1 text-muted-foreground">
                              <span>{discussion.messageCount} replies</span>
                              <span>{discussion.lastActivity as string}</span>
                          </div>
                      </div>
                    ))
                  }
                   <div className="text-center pt-2">
                      <Button asChild size="sm">
                          <Link href="/discussions/new"><PlusCircle className="mr-2 h-4 w-4" /> New Discussion</Link>
                      </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Collective Wisdom Card */}
              <Card className="col-span-1 shadow-sm">
                 <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg"><BrainCircuit className="text-primary"/>Collective Wisdom</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="wisdom-categories flex flex-wrap gap-2">
                      <Badge variant="secondary" className="category">Teaching Methods</Badge>
                      <Badge variant="secondary" className="category">Study Techniques</Badge>
                      <Badge variant="secondary" className="category">Digital Tools</Badge>
                  </div>
                  <div className="share-box p-3 rounded-md bg-muted/50 border border-primary/20 text-center">
                      <Lightbulb className="mx-auto h-6 w-6 text-primary mb-1"/>
                      <h4 className="font-semibold mb-1 text-sm">Share Your Idea</h4>
                      <p className="text-xs text-muted-foreground mb-3">Contribute to the community.</p>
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
      <footer className="bg-card border-t mt-12">
        <div className="container mx-auto py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="footer-section col-span-1 md:col-span-2 lg:col-span-1">
                    <Logo />
                    <p className="text-muted-foreground mt-3 text-xs">Connecting students and educators across Malaysia to foster collaboration and knowledge sharing.</p>
                    <div className="social-links flex gap-3 mt-4">
                        <Link href="#" className="social-link"><Facebook className="h-4 w-4"/></Link>
                        <Link href="#" className="social-link"><Twitter className="h-4 w-4"/></Link>
                        <Link href="#" className="social-link"><Instagram className="h-4 w-4"/></Link>
                        <Link href="#" className="social-link"><Linkedin className="h-4 w-4"/></Link>
                    </div>
                </div>
                <div className="footer-section">
                    <h3 className="font-semibold mb-3 text-base">Quick Links</h3>
                    <ul className="footer-links space-y-2 text-xs text-muted-foreground">
                        <li><Link href="/discussions" className="hover:text-primary flex items-center gap-1"><ChevronRight className="h-3 w-3"/>Discussions</Link></li>
                        <li><Link href="/leaderboard" className="hover:text-primary flex items-center gap-1"><ChevronRight className="h-3 w-3"/>Leaderboard</Link></li>
                        <li><Link href="/people" className="hover:text-primary flex items-center gap-1"><ChevronRight className="h-3 w-3"/>Community</Link></li>
                        <li><Link href="/posts" className="hover:text-primary flex items-center gap-1"><ChevronRight className="h-3 w-3"/>Resources</Link></li>
                    </ul>
                </div>
                <div className="footer-section">
                   <h3 className="font-semibold mb-3 text-base">Support</h3>
                  <ul className="footer-links space-y-2 text-xs text-muted-foreground">
                    <li><Link href="#" className="hover:text-primary flex items-center gap-1"><ChevronRight className="h-3 w-3"/>Help Center</Link></li>
                    <li><Link href="#" className="hover:text-primary flex items-center gap-1"><ChevronRight className="h-3 w-3"/>Privacy Policy</Link></li>
                    <li><Link href="#" className="hover:text-primary flex items-center gap-1"><ChevronRight className="h-3 w-3"/>Terms of Service</Link></li>
                  </ul>
                </div>
                 <div className="footer-section">
                    <h3 className="font-semibold mb-3 text-base">Connect</h3>
                     <p className="text-xs text-muted-foreground">Stay up to date with the latest news and updates.</p>
                </div>
             </div>
             <div className="copyright mt-8 pt-6 border-t text-center text-xs text-muted-foreground">
                &copy; {new Date().getFullYear()} StudySphere. All rights reserved.
             </div>
          </div>
        </footer>
    </div>
  );
}

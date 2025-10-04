// src/app/page.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Users, MessageSquare, BrainCircuit, Lightbulb, PlusCircle, Facebook, Twitter, Instagram, Linkedin, ChevronRight, LayoutGrid, Clock } from "lucide-react";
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

const Sidebar = () => (
    <div className="flex flex-col gap-5">
        <div className="wisdom-section bg-card rounded-2xl p-6 shadow-md">
            <h3 className="wisdom-title text-xl font-bold mb-4 text-center">Collective Wisdom</h3>
            <div className="category-grid grid grid-cols-1 gap-3">
                {["Teaching Methods", "Study Techniques", "Digital Tools", "Classroom Resources", "Assessment Strategies"].map(category => (
                    <div key={category} className="category-card bg-gradient-to-r from-accent to-primary/30 p-4 rounded-lg text-center font-semibold cursor-pointer transition-transform hover:-translate-y-1">
                        {category}
                    </div>
                ))}
            </div>
        </div>
        <div className="share-section bg-gradient-to-br from-primary to-secondary text-white rounded-2xl p-6 text-center shadow-lg">
            <h3 className="share-title text-xl font-bold mb-2">Share Your Idea</h3>
            <p className="share-description opacity-90 mb-4 text-sm">Contribute to the community and help fellow educators grow.</p>
            <Button variant="outline" className="share-btn bg-white text-primary w-full hover:bg-white/90">
                <Lightbulb className="mr-2 h-4 w-4" /> Share Your Wisdom
            </Button>
        </div>
    </div>
);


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
                    className="w-full rounded-full py-6 pl-12 shadow-sm text-base bg-card/80 backdrop-blur-sm"
                />
            </div>
        </section>


        <div className="main-layout grid grid-cols-1 lg:grid-cols-[1fr,350px] gap-6">
            <div className="lg:col-span-1 space-y-6">
                 {loading ? Array.from({length: 3}).map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-xl"/>) :
                    discussions.map(discussion => (
                      <DiscussionCard key={discussion.id} discussion={discussion} />
                    ))
                  }
                   {loading ? Array.from({length: 3}).map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-xl"/>) :
                    posts.map(post => (
                      <PostCard key={post.id} post={post} />
                    ))
                  }
            </div>
            <aside className="sidebar lg:col-span-1">
                <Sidebar/>
            </aside>
        </div>
        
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

const DiscussionCard = ({ discussion }: { discussion: Discussion }) => (
    <div className="discussion-card block bg-card/50 dark:bg-primary/10 rounded-xl p-5 border-l-4 border-accent transition-all duration-300 hover:bg-card hover:shadow-lg hover:translate-x-1 cursor-pointer">
        <div className="discussion-content mb-3">
            <h3 className="discussion-title text-lg font-semibold text-foreground mb-2">{discussion.title}</h3>
            <p className="discussion-text text-sm text-muted-foreground line-clamp-2">
                {discussion.messages && discussion.messages.length > 0 ? discussion.messages[0].text : ''}
            </p>
        </div>
        <div className="discussion-meta flex justify-between items-center text-xs text-muted-foreground/80">
            <div className="discussion-author flex items-center gap-2">
                <div className="author-avatar w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xs">
                    {discussion.author.name.charAt(0)}
                </div>
                <span>{discussion.author.name}</span>
            </div>
            <div className="discussion-stats flex items-center gap-4">
                <span className="stat flex items-center gap-1.5">
                    <MessageSquare className="inline h-4 w-4 mr-1" />
                    <span>{discussion.messageCount} replies</span>
                </span>
                <span className="stat flex items-center gap-1.5">
                     <Clock className="h-4 w-4" />
                    <span>{discussion.lastActivity as string}</span>
                </span>
            </div>
        </div>
    </div>
);


const PostCard = ({ post }: { post: Post }) => (
    <div className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300 hover:shadow-lg hover:border-primary/30 border-2 border-transparent cursor-pointer">
        <h3 className="font-bold text-lg mb-2 text-primary">{post.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2 mb-4">{post.content}</p>
        <div className="flex justify-between items-center text-xs text-gray-500">
            <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                    <AvatarImage src={post.author.avatarUrl} />
                    <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{post.author.name}</span>
            </div>
            <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <Badge variant="secondary">{post.subject}</Badge>
                </span>
            </div>
        </div>
    </div>
);

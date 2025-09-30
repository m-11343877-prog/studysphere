
// src/app/page.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Lightbulb, BookCopy, PlusCircle } from "lucide-react";
import PostCard from "@/components/post-card";
import { useTranslation } from "@/hooks/use-translation";
import Link from "next/link";
import {
  Card,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { useState, useEffect } from "react";
import { getPosts } from "@/lib/firestore-service";
import type { Post } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";

const heroImages = [
  { src: "https://picsum.photos/seed/education/1200/400", hint: "education classroom" },
  { src: "https://picsum.photos/seed/students-collaborating/1200/400", hint: "students collaborating" },
  { src: "https://picsum.photos/seed/library-books/1200/400", hint: "library books" },
  { src: "https://picsum.photos/seed/science-lecture/1200/400", hint: "science lecture" },
];

export default function Home() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<'all' | 'method' | 'knowledge'>('all');
  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  useEffect(() => {
    async function fetchPosts() {
        setLoading(true);
        try {
            const fetchedPosts = await getPosts();
            setPosts(fetchedPosts);
            setFilteredPosts(fetchedPosts);
        } catch (error) {
            console.error("Failed to fetch posts:", error);
        } finally {
            setLoading(false);
        }
    }
    fetchPosts();
  }, []);

  useEffect(() => {
    if (filter === 'all') {
      setFilteredPosts(posts);
    } else {
      setFilteredPosts(posts.filter(post => post.type === filter));
    }
  }, [filter, posts]);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 30000); // Change image every 30 seconds

    return () => clearInterval(timer); // Cleanup interval on component unmount
  }, []);


  return (
    <div className="flex flex-col items-center">
      <div className="w-full">
        <main>
          <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white overflow-hidden">
            <div className="absolute inset-0 z-0">
               {heroImages.map((image, index) => (
                <Image
                  key={index}
                  src={image.src}
                  alt="Banner"
                  fill
                  className={`object-cover transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
                  data-ai-hint={image.hint}
                  priority={index === 0} // Prioritize loading the first image
                />
              ))}
              <div className="absolute inset-0 bg-black/50"></div>
            </div>
            <div className="relative z-10 p-4 w-full max-w-3xl mx-auto flex flex-col items-center">
              <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4">
                {t('home.title')}
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
                {t('home.description')}
              </p>
               <div className="w-full max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-4">
                  <form className="flex-grow flex items-center gap-2 p-2 bg-white/90 rounded-full shadow-lg border w-full">
                    <Search className="h-5 w-5 text-gray-500 ml-3" />
                    <Input
                      type="text"
                      placeholder={t('home.search_placeholder_new')}
                      className="flex-1 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 text-base text-gray-800 placeholder:text-gray-500"
                    />
                    <Button type="submit" className="rounded-full px-6">
                      {t('home.search_button')}
                    </Button>
                  </form>
                  <Button size="lg" asChild className="rounded-full h-12 px-6 font-bold text-base w-full sm:w-auto">
                    <Link href="/share">
                      <PlusCircle className="mr-2 h-5 w-5" />
                      <span>{t('home.share_idea_button')}</span>
                    </Link>
                  </Button>
                </div>
            </div>
          </section>
          
          <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 md:p-8">
            <section className="my-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card 
                  onClick={() => setFilter('all')}
                  className={`p-6 flex flex-col items-center justify-center text-center bg-blue-50 border-2 h-full cursor-pointer transition-all duration-200 ${filter === 'all' ? 'border-primary shadow-lg' : 'border-blue-200 hover:border-primary/50'}`}>
                    <CardTitle className="font-bold text-blue-900">{t('home.tabs.all')}</CardTitle>
                </Card>
                <Card 
                  onClick={() => setFilter('method')}
                  className={`p-6 flex flex-col items-center justify-center text-center bg-yellow-50 border-2 h-full cursor-pointer transition-all duration-200 ${filter === 'method' ? 'border-primary shadow-lg' : 'border-yellow-200 hover:border-primary/50'}`}>
                    <Lightbulb className="h-8 w-8 text-yellow-500 mb-2" />
                    <CardTitle className="font-bold text-yellow-900">{t('home.tabs.methods')}</CardTitle>
                </Card>
                <Card 
                  onClick={() => setFilter('knowledge')}
                  className={`p-6 flex flex-col items-center justify-center text-center bg-green-50 border-2 h-full cursor-pointer transition-all duration-200 ${filter === 'knowledge' ? 'border-primary shadow-lg' : 'border-green-200 hover:border-primary/50'}`}>
                    <BookCopy className="h-8 w-8 text-green-500 mb-2" />
                    <CardTitle className="font-bold text-green-900">{t('home.tabs.knowledge')}</CardTitle>
                </Card>
              </div>
            </section>

            <section>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                  Array.from({ length: 6 }).map((_, i) => (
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
                        <div className="flex justify-between items-center pt-2">
                          <Skeleton className="h-6 w-16" />
                          <Skeleton className="h-9 w-24 rounded-full" />
                        </div>
                      </div>
                    </Card>
                  ))
                ) : filteredPosts.length > 0 ? (
                  filteredPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-16 border-dashed border-2 rounded-lg">
                    <h2 className="text-xl font-semibold">{t('home.no_posts_found_title')}</h2>
                    <p className="text-muted-foreground mt-2">{t('home.no_posts_found_description')}</p>
                  </div>
                )}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}


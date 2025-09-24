// src/app/page.tsx
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Search, Lightbulb, BookCopy } from "lucide-react";
import PostCard from "@/components/post-card";
import { dummyPosts } from "@/lib/dummy-data";
import { useTranslation } from "@/hooks/use-translation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function Home() {
  const { t, language } = useTranslation();
  const teachingMethods = dummyPosts.filter(p => p.type === 'method');
  const knowledgePosts = dummyPosts.filter(p => p.type === 'knowledge');
  const featuredPost = dummyPosts[2]; // Using post-3 as the featured one

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          <div className="md:w-1/2 text-left">
            <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary mb-4">
              {t('home.title')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              {language === 'ms' ? 'Platform di mana guru berkongsi inspirasi, murid berkembang bersama.' : t('home.description')}
            </p>
          </div>
          <div className="md:w-1/2">
            <Image
              src="https://i.pinimg.com/564x/a3/13/c5/a313c53578759508544a7f93822a0482.jpg"
              alt="Teacher and students collaborating on a laptop"
              width={600}
              height={400}
              className="rounded-lg"
              data-ai-hint="teacher students collaboration cartoon"
            />
          </div>
        </div>
        
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder={t('home.search_placeholder_new')}
              className="w-full pl-12 py-6 text-base rounded-full shadow-sm" 
            />
          </div>
          <Button size="lg" className="w-full sm:w-auto rounded-full bg-[#007BFF] hover:bg-[#0056b3] text-white">
             {t('home.cta_button_new')}
             <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </header>

      <Tabs defaultValue="all" className="w-full mb-16">
        <TabsList className="grid w-full grid-cols-3 gap-4 bg-transparent p-0 h-auto">
          <TabsTrigger value="all" className="p-0 h-full">
            <Card className="w-full text-left bg-blue-50 dark:bg-blue-900/20 hover:shadow-md transition-shadow h-full">
                <CardHeader>
                    <CardTitle className="font-headline">{t('home.tabs.all')}</CardTitle>
                </CardHeader>
            </Card>
          </TabsTrigger>
          <TabsTrigger value="methods" className="p-0 h-full">
             <Card className="w-full text-left bg-yellow-50 dark:bg-yellow-900/20 hover:shadow-md transition-shadow h-full">
                <CardHeader>
                    <Lightbulb className="h-6 w-6 text-yellow-500 mb-2" />
                    <CardTitle className="font-headline">{t('home.tabs.methods')}</CardTitle>
                    <CardDescription>{t('home.tabs.methods_description')}</CardDescription>
                </CardHeader>
            </Card>
          </TabsTrigger>
          <TabsTrigger value="knowledge" className="p-0 h-full">
             <Card className="w-full text-left bg-green-50 dark:bg-green-900/20 hover:shadow-md transition-shadow h-full">
                <CardHeader>
                    <BookCopy className="h-6 w-6 text-green-500 mb-2" />
                    <CardTitle className="font-headline">{t('home.tabs.knowledge')}</CardTitle>
                    <CardDescription>{t('home.tabs.knowledge_description')}</CardDescription>
                </CardHeader>
            </Card>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {dummyPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="methods" className="mt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teachingMethods.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="knowledge" className="mt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {knowledgePosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
      
      {/* Featured Contribution Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold font-headline text-center mb-8">{t('home.featured_contribution.title')}</h2>
        <Card className="w-full max-w-4xl mx-auto overflow-hidden md:flex">
           <div className="md:w-1/2 h-64 md:h-auto relative">
                <Image
                    src={featuredPost.imageUrl}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                    data-ai-hint={featuredPost.imageHint}
                />
            </div>
          <div className="md:w-1/2 flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-2xl leading-tight">
                {featuredPost.title}
              </CardTitle>
              <div className="text-sm text-muted-foreground">
                By {featuredPost.author.displayName}
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground line-clamp-3">{featuredPost.content}</p>
            </CardContent>
            <div className="p-6 pt-0">
               <Button asChild>
                  <Link href={`/posts/${featuredPost.id}`}>{t('home.featured_contribution.read_more')}</Link>
               </Button>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}

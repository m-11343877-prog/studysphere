// src/app/about/page.tsx
"use client";

import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useTranslation } from "@/hooks/use-translation";
import { Github, Instagram, BrainCircuit, Database, Wind } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const creators = [
  {
    name: "ADAM SALIHIN",
    roleKey: "creator_one.role",
    avatarUrl: "https://picsum.photos/seed/creator-adam-new/200/200",
    descriptionKey: "creator_one.description",
    github: "#",
    instagram: "#",
  },
  {
    name: "IDLAN HARIEZ",
    roleKey: "creator_two.role",
    avatarUrl: "https://picsum.photos/seed/creator-idlan-new/200/200",
    descriptionKey: "creator_two.description",
    github: "#",
    instagram: "#",
  },
  {
    name: "AQILAH AYUNI",
    roleKey: "creator_three.role",
    avatarUrl: "https://picsum.photos/seed/creator-aqilah-new/200/200",
    descriptionKey: "creator_three.description",
    github: "#",
    instagram: "#",
  },
  {
    name: "SYAZWINA BALQIS",
    roleKey: "creator_four.role",
    avatarUrl: "/images/syazwina.png",
    descriptionKey: "creator_four.description",
    github: "#",
    instagram: "#",
  },
];

const techStack = [
    { name: "Next.js", icon: <Wind /> },
    { name: "Firebase", icon: <Database /> },
    { name: "Genkit AI", icon: <BrainCircuit /> },
]

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight text-primary mb-4">
            {t('about.title')}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('about.description')}
          </p>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-16">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-80 w-full rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="https://picsum.photos/seed/about-mission/800/600"
              alt="Our Mission"
              fill
              className="object-cover"
              data-ai-hint="collaboration learning community"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold font-headline mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              At StudySphere, our mission is to create a collaborative and accessible learning ecosystem for educators and students across Malaysia. We believe in the power of shared knowledge to elevate education, foster innovation in teaching, and empower the next generation of learners. By providing a platform for connection and resource sharing, we aim to build a stronger, more united educational community.
            </p>
          </div>
        </div>
      </section>
      
      {/* Meet the Creators Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-headline text-center mb-12">{t('about.creators_title')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {creators.map((creator) => (
              <Card key={creator.name} className="bg-card rounded-2xl shadow-md overflow-hidden text-center group">
                <CardHeader className="p-0">
                  <div className="relative h-40 bg-gradient-to-br from-secondary/20 to-accent/20">
                     <Avatar className="h-28 w-28 absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 border-4 border-background shadow-lg transition-transform group-hover:scale-110">
                        <AvatarImage src={creator.avatarUrl} alt={creator.name} />
                        <AvatarFallback>{creator.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </div>
                </CardHeader>
                <CardContent className="pt-20 px-6 pb-6 text-center">
                    <h3 className="font-headline text-xl font-semibold">{creator.name}</h3>
                    <p className="text-sm font-medium text-primary mb-3">{t(`about.creators.${creator.roleKey}`)}</p>
                    <p className="text-muted-foreground text-sm mb-4">{t(`about.creators.${creator.descriptionKey}`)}</p>
                    <div className="flex justify-center gap-4">
                        <Link href={creator.github} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="icon" className="rounded-full">
                                <Github className="h-5 w-5" />
                            </Button>
                        </Link>
                        <Link href={creator.instagram} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="icon" className="rounded-full">
                                <Instagram className="h-5 w-5" />
                            </Button>
                        </Link>
                    </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
       <section className="py-16">
        <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold font-headline mb-4">Powered By</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
                StudySphere is built with modern, powerful technologies to provide a seamless and intelligent user experience.
            </p>
            <div className="flex flex-wrap justify-center gap-8">
                {techStack.map(tech => (
                    <div key={tech.name} className="flex flex-col items-center gap-3">
                        <div className="bg-muted/60 rounded-full p-4 text-primary">
                            {tech.icon}
                        </div>
                        <span className="font-semibold">{tech.name}</span>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
          <div className="container mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Join Our Growing Community</h2>
              <p className="max-w-xl mx-auto mb-8">
                Become part of a network of passionate educators and learners. Share your insights, discover new methods, and grow together.
              </p>
              <Button size="lg" variant="secondary" asChild>
                  <Link href="/login">Get Started</Link>
              </Button>
          </div>
      </section>
    </div>
  );
}

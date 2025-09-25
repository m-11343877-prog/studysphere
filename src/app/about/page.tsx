// src/app/about/page.tsx
"use client";

import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "@/hooks/use-translation";
import { Github, Instagram } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const creators = [
  {
    name: "Adam salihin",
    roleKey: "creator_one.role",
    avatarUrl: "https://picsum.photos/seed/modern-creator1/200/200",
    descriptionKey: "creator_one.description",
    github: "#",
    instagram: "#",
  },
  {
    name: "Idlan hariez",
    roleKey: "creator_two.role",
    avatarUrl: "https://picsum.photos/seed/modern-creator2/200/200",
    descriptionKey: "creator_two.description",
    github: "#",
    instagram: "#",
  },
  {
    name: "aqilah ayuni",
    roleKey: "creator_three.role",
    avatarUrl: "https://picsum.photos/seed/modern-creator3/200/200",
    descriptionKey: "creator_three.description",
    github: "#",
    instagram: "#",
  },
  {
    name: "syazwina balqis",
    roleKey: "creator_four.role",
    avatarUrl: "https://picsum.photos/seed/modern-creator4/200/200",
    descriptionKey: "creator_four.description",
    github: "#",
    instagram: "#",
  },
];

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary mb-4">
          {t('about.title')}
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          {t('about.description')}
        </p>
      </header>

      <section className="mb-16">
        <div className="relative h-64 md:h-96 w-full rounded-lg overflow-hidden shadow-lg">
             <Image
              src="https://picsum.photos/seed/about-hero/1200/400"
              alt="Team working together"
              fill
              className="object-cover"
              data-ai-hint="team collaboration office"
            />
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold font-headline text-center mb-8">{t('about.creators_title')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {creators.map((creator) => (
                <Card key={creator.name} className="text-center flex flex-col">
                    <CardHeader>
                        <Avatar className="h-24 w-24 mx-auto mb-4 border-4 border-primary/20">
                            <AvatarImage src={creator.avatarUrl} alt={creator.name} />
                            <AvatarFallback>{creator.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <CardTitle className="font-serif">{creator.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{t(`about.creators.${creator.roleKey}`)}</p>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <p className="text-muted-foreground">{t(`about.creators.${creator.descriptionKey}`)}</p>
                    </CardContent>
                    <CardFooter className="justify-center gap-4">
                         <Link href={creator.github} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="icon">
                                <Github className="h-5 w-5" />
                            </Button>
                        </Link>
                        <Link href={creator.instagram} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="icon">
                                <Instagram className="h-5 w-5" />
                            </Button>
                        </Link>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </section>
    </div>
  );
}

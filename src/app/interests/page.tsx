
// src/app/interests/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";
import { updateUser } from "@/lib/firestore-service";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const allInterests = [
    "Gamification", "Active Learning", "Biology", "Chemistry", "Physics", 
    "Mathematics", "History", "Languages", "EdTech", "Project-Based Learning", 
    "Art & Design", "Music"
];

export default function InterestsPage() {
    const { user } = useAuth();
    const router = useRouter();
    const { toast } = useToast();
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const toggleInterest = (interest: string) => {
        setSelectedInterests(prev => 
            prev.includes(interest)
                ? prev.filter(i => i !== interest)
                : [...prev, interest]
        );
    };

    const handleContinue = async () => {
        if (!user) {
            toast({ title: "Error", description: "You must be logged in.", variant: "destructive" });
            router.push('/login');
            return;
        }
        if (selectedInterests.length < 3) {
            toast({ title: "Select more interests", description: "Please select at least 3 interests.", variant: "destructive" });
            return;
        }

        setIsLoading(true);
        try {
            await updateUser(user.id, { interests: selectedInterests });
            toast({ title: "Success", description: "Your interests have been saved." });
            router.push("/");
        } catch (error) {
            toast({ title: "Error", description: "Could not save your interests. Please try again.", variant: "destructive" });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-background p-4">
            <Card className="w-full max-w-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-headline">Welcome to StudySphere!</CardTitle>
                    <CardDescription>To get started, please select at least 3 topics you're interested in.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-3 justify-center mb-8">
                        {allInterests.map(interest => (
                            <Badge
                                key={interest}
                                variant={selectedInterests.includes(interest) ? "default" : "outline"}
                                className="text-base py-2 px-4 cursor-pointer transition-all hover:bg-primary/10"
                                onClick={() => toggleInterest(interest)}
                            >
                                {interest}
                            </Badge>
                        ))}
                    </div>
                    <Button onClick={handleContinue} className="w-full" disabled={isLoading}>
                         {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Continue
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

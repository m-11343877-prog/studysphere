// src/app/shop/page.tsx
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { useAuth } from '@/contexts/auth-context';
import { shopItems } from '@/lib/shop-items';
import type { ShopItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CircleDollarSign, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { purchaseShopItemAction } from '../actions';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function ShopPage() {
    const { user, updateUser } = useAuth();
    const { toast } = useToast();
    const [isPurchasing, setIsPurchasing] = useState<string | null>(null);

    const userStudyBucks = Math.floor((user?.points || 0) / 10);
    const userInventory = user?.inventory || [];

    const handlePurchase = async (item: ShopItem) => {
        if (!user) {
            toast({ title: 'You must be logged in to purchase items.', variant: 'destructive' });
            return;
        }

        if (userStudyBucks < item.price) {
            toast({ title: 'Not enough StudyBucks!', description: `You need ${item.price} StudyBucks to buy the ${item.name}.`, variant: 'destructive' });
            return;
        }

        setIsPurchasing(item.id);
        try {
            await purchaseShopItemAction({
                userId: user.id,
                itemId: item.id,
                itemPrice: item.price,
            });
            
            // Optimistically update user context
            const costInPoints = item.price * 10;
            const updatedUser = {
                ...user,
                points: (user.points || 0) - costInPoints,
                inventory: [...userInventory, item.id],
            };
            updateUser(updatedUser);

            toast({ title: 'Purchase Successful!', description: `You have bought the ${item.name}.` });
        } catch (error: any) {
            toast({ title: 'Purchase Failed', description: error.message, variant: 'destructive' });
        } finally {
            setIsPurchasing(null);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <header className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary mb-4">
                    StudySphere Shop
                </h1>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                    Spend your hard-earned StudyBucks on cool cosmetic items for your profile!
                </p>
            </header>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {shopItems.map((item) => {
                    const isOwned = userInventory.includes(item.id);
                    const canAfford = userStudyBucks >= item.price;

                    return (
                        <Card key={item.id} className="flex flex-col overflow-hidden">
                            <CardHeader className="p-0">
                                <div className="bg-muted/50 aspect-square flex items-center justify-center p-6">
                                    <Image src={item.imageUrl} alt={item.name} width={150} height={150} className="object-contain" />
                                </div>
                            </CardHeader>
                            <CardContent className="p-4 flex-grow">
                                <CardTitle className="text-lg font-headline mb-2">{item.name}</CardTitle>
                                <div className="flex items-center gap-2 text-primary font-semibold">
                                    <CircleDollarSign className="h-5 w-5" />
                                    <span>{item.price} StudyBucks</span>
                                </div>
                            </CardContent>
                            <CardFooter className="p-4 pt-0">
                                {isOwned ? (
                                    <Button disabled variant="outline" className="w-full">Owned</Button>
                                ) : (
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button disabled={!canAfford || !!isPurchasing} className="w-full">
                                                {isPurchasing === item.id 
                                                    ? <Loader2 className="h-4 w-4 animate-spin" /> 
                                                    : 'Buy'
                                                }
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Confirm Purchase</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Are you sure you want to buy the {item.name} for {item.price} StudyBucks?
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handlePurchase(item)}>Confirm</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                )}
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}

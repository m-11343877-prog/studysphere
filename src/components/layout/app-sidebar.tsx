// src/components/layout/app-sidebar.tsx
"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { usePathname } from "next/navigation";
import Link from 'next/link';
import { useTranslation } from "@/hooks/use-translation";
import { LayoutGrid, MessageSquare, Trophy, Info, PlusCircle, Settings, LogOut, Users, BookHeart, ShoppingBag } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";

const AppSidebar = () => {
    const pathname = usePathname();
    const { t } = useTranslation();
    const { logout } = useAuth();
    
    const menuItems = [
        { href: "/dashboard", label: t('header.dashboard'), icon: LayoutGrid },
        { href: "/discussions", label: t('header.discussions'), icon: MessageSquare },
        { href: "/posts", label: t('header.share'), icon: PlusCircle },
        { href: "/leaderboard", label: t('header.leaderboard'), icon: Trophy },
        { href: "/people", label: t('header.people'), icon: Users },
        { href: "/shop", label: t('header.shop'), icon: ShoppingBag },
        { href: "/about", label: t('header.about'), icon: Info },
    ];
    
    const bottomMenuItems = [
        { href: "/settings", label: t('header.user_menu.settings'), icon: Settings },
        { onClick: logout, label: t('header.user_menu.logout'), icon: LogOut },
    ]

    return (
        <aside className="w-64 flex-col h-screen sticky top-0 bg-gradient-to-b from-primary to-secondary text-primary-foreground p-4 hidden md:flex">
          <div className="p-4 mb-4 border-b border-primary-foreground/20">
             <Link href="/" className="flex items-center gap-3">
                <div className="bg-primary-foreground/90 p-2 rounded-lg">
                    <BookHeart className="text-primary" />
                </div>
                <span className="text-xl font-bold font-headline text-primary-foreground">
                    StudySphere
                </span>
            </Link>
          </div>
        <nav className="flex flex-col flex-1">
          <ul className="flex-1 space-y-2">
            {menuItems.map(item => (
                <li key={item.href}>
                    <Link href={item.href}>
                        <span className={cn(
                            "flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all hover:bg-primary-foreground/10",
                            pathname.startsWith(item.href) && "bg-primary-foreground/10 border-l-4 border-accent"
                        )}>
                            <item.icon className="h-5 w-5" />
                            <span>{item.label}</span>
                        </span>
                    </Link>
                </li>
            ))}
          </ul>
           <ul>
            {bottomMenuItems.map(item => (
                <li key={item.label}>
                    {item.href ? (
                        <Link href={item.href}>
                             <span className={cn(
                                "flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all hover:bg-primary-foreground/10",
                                pathname.startsWith(item.href) && "bg-primary-foreground/10"
                            )}>
                                <item.icon className="h-5 w-5" />
                                <span>{item.label}</span>
                            </span>
                        </Link>
                    ) : (
                         <button onClick={item.onClick} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all hover:bg-primary-foreground/10">
                            <item.icon className="h-5 w-5" />
                            <span>{item.label}</span>
                        </button>
                    )}
                </li>
            ))}
          </ul>
        </nav>
      </aside>
    );
}

export default AppSidebar;

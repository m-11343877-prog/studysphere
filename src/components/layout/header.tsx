// src/components/layout/header.tsx
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bell,
  Menu,
  MessageSquare,
  PlusCircle,
  Settings,
  User as UserIcon,
  LogOut,
  LayoutGrid,
  Info,
  Trophy,
  Users,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import Logo from './logo';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useTranslation } from '@/hooks/use-translation';
import { useAuth } from '@/contexts/auth-context';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

export default function Header() {
  const { isLoggedIn, user, logout } = useAuth();
  const { t } = useTranslation();
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const handleLogout = () => {
    logout();
  };
  
  const authPages = ['/login', '/signup', '/interests'];
  if (authPages.includes(pathname)) {
    return null; // Don't render header on auth pages
  }

  const navLinks = [
    { href: "/dashboard", label: t('header.dashboard'), icon: LayoutGrid },
    { href: "/discussions", label: t('header.discussions'), icon: MessageSquare },
    { href: "/leaderboard", label: t('header.leaderboard'), icon: Trophy },
    { href: "/people", label: t('header.people'), icon: Users },
    { href: "/about", label: t('header.about'), icon: Info },
  ];

  if (!isLoggedIn) {
     return (
        <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
            <div className="flex items-center gap-6 text-sm font-medium">
                <Link href="/" className="flex items-center gap-2">
                    <Logo />
                </Link>
            </div>
             <div className="flex items-center gap-4 ml-auto">
                <Button variant="ghost" asChild>
                    <Link href="/login">{t('header.login')}</Link>
                </Button>
                <Button asChild className="signup-button rounded-full font-bold">
                    <Link href="/signup">{t('header.signup')}</Link>
                </Button>
            </div>
        </header>
    );
  }
  
  // Logged-in header
  return (
    <header className="flex h-16 items-center justify-between gap-4 bg-transparent px-4 sm:px-6 md:px-8">
        <h1 className="text-2xl font-bold font-headline capitalize">
          {pathname.split('/').pop() || 'Home'}
        </h1>
       <div className={cn("flex items-center gap-4")}>
        {user ? (
          <div className="flex items-center gap-4">
             <Button variant="ghost" size="icon" className="rounded-full">
                <Bell className="h-5 w-5" />
                <span className="sr-only">Toggle notifications</span>
            </Button>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-3 p-0 h-auto">
                    <Avatar className="h-10 w-10 border-2 border-primary/50">
                        <AvatarImage src={user.avatarUrl} alt={user.displayName} />
                        <AvatarFallback className="bg-primary/20">{user.displayName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    {!isMobile && (
                        <div className="text-left">
                            <div className="font-semibold">{user.displayName}</div>
                            <div className="text-xs text-muted-foreground capitalize">{user.role}</div>
                        </div>
                    )}
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>{t('header.user_menu.my_account')}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/profile" className="flex items-center gap-2"><UserIcon className="h-4 w-4" />{t('header.user_menu.profile')}</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/settings" className="flex items-center gap-2"><Settings className="h-4 w-4" />{t('header.user_menu.settings')}</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2"><LogOut className="h-4 w-4" />{t('header.user_menu.logout')}</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <div className={cn("hidden md:flex items-center gap-2")}>
             <Button variant="ghost" asChild>
                <Link href="/login">{t('header.login')}</Link>
            </Button>
            <Button asChild className="signup-button rounded-full font-bold">
                <Link href="/signup">{t('header.signup')}</Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}

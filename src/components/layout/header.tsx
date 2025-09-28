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
  User,
  LogOut,
  LayoutGrid,
  Info,
  Trophy,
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
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from '@/components/ui/sheet';
import Logo from './logo';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useTranslation } from '@/hooks/use-translation';
import { useAuth } from '@/contexts/auth-context';
import { cn } from '@/lib/utils';

export default function Header() {
  const { isLoggedIn, user, logout } = useAuth();
  const { t } = useTranslation();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
  };
  
  const authPages = ['/login', '/signup'];
  if (authPages.includes(pathname)) {
    return null; // Don't render header on auth pages
  }

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="flex items-center gap-2">
                <Logo />
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                <Link href="/dashboard" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t('header.dashboard')}
                </Link>
                <Link href="/discussions" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t('header.discussions')}
                </Link>
                <Link href="/leaderboard" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t('header.leaderboard')}
                </Link>
                <Link href="/about" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t('header.about')}
                </Link>
            </nav>
        </div>
      
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="shrink-0 md:hidden ml-auto">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0">
           <SheetHeader className="p-4 border-b">
                <Link href="/" className="flex items-center gap-2">
                    <Logo />
                </Link>
            </SheetHeader>
          <nav className="grid gap-2 p-4">
             <Link href="/dashboard" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
              <LayoutGrid className="h-5 w-5" />
              {t('header.dashboard')}
            </Link>
             <Link href="/discussions" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
              <MessageSquare className="h-5 w-5" />
              {t('header.discussions')}
            </Link>
             <Link href="/leaderboard" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
              <Trophy className="h-5 w-5" />
              {t('header.leaderboard')}
            </Link>
            <Link href="/about" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
              <Info className="h-5 w-5" />
              {t('header.about')}
            </Link>
            <Link href="/share" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
              <PlusCircle className="h-5 w-5" />
              {t('header.share')}
            </Link>
          </nav>
        </SheetContent>
      </Sheet>


      <div className={cn("flex items-center gap-4", { 'ml-auto': !isLoggedIn })}>
        <Button variant="outline" size="sm" asChild className="hidden md:flex">
            <Link href="/share">
                <PlusCircle className="mr-2 h-4 w-4" />
                {t('header.share')}
            </Link>
        </Button>
        {isLoggedIn && user ? (
          <div className="flex items-center gap-4 ml-auto">
            <Button variant="ghost" size="icon" className="rounded-full">
                <Bell className="h-5 w-5" />
                <span className="sr-only">Toggle notifications</span>
            </Button>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="icon" className="rounded-full">
                    <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatarUrl} alt={user.displayName} />
                    <AvatarFallback className="bg-primary/20">{user.displayName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="sr-only">Toggle user menu</span>
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                <DropdownMenuLabel>{t('header.user_menu.my_account')}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/profile" className="flex items-center gap-2"><User className="h-4 w-4" />{t('header.user_menu.profile')}</Link></DropdownMenuItem>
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

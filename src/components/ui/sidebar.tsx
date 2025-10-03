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
  
  const authPages = ['/login', '/signup', '/interests'];
  const isAuthPage = authPages.includes(pathname);
  const showAppLayout = isLoggedIn && !isAuthPage;
  
  const navLinks = [
    { href: "/dashboard", label: t('header.dashboard'), icon: LayoutGrid },
    { href: "/discussions", label: t('header.discussions'), icon: MessageSquare },
    { href: "/leaderboard", label: t('header.leaderboard'), icon: Trophy },
    { href: "/people", label: t('header.people'), icon: Users },
    { href: "/about", label: t('header.about'), icon: Info },
  ];

  if (!showAppLayout) {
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


  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="shrink-0 md:hidden">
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
            {navLinks.map(link => (
                <Link key={link.href} href={link.href} className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
                    <link.icon className="h-5 w-5" />
                    {link.label}
                </Link>
            ))}
            <Link href="/posts" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
              <PlusCircle className="h-5 w-5" />
              {t('header.share')}
            </Link>
          </nav>
        </SheetContent>
      </Sheet>

      <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="flex items-center gap-2">
            <Logo />
          </Link>
          {navLinks.map(link => (
                 <Link key={link.href} href={link.href} className={cn(
                    "transition-colors hover:text-foreground",
                    pathname.startsWith(link.href) ? "text-foreground" : "text-muted-foreground"
                 )}>
                    {link.label}
                </Link>
            ))}
      </div>

      <div className="ml-auto flex items-center gap-4">
        <Button variant="outline" size="sm" asChild>
            <Link href="/posts">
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
                    <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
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
          <div className={cn("flex items-center gap-2", "ml-auto")}>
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

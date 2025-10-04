// src/components/layout/header.tsx
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bell,
  Menu,
  Settings,
  User as UserIcon,
  LogOut,
  Moon,
  Sun,
  GraduationCap,
  Plus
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
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useTranslation } from '@/hooks/use-translation';
import { useAuth } from '@/contexts/auth-context';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { useSettings } from '@/contexts/settings-context';
import Logo from './logo';


export default function Header() {
  const { isLoggedIn, user, logout } = useAuth();
  const { t } = useTranslation();
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const { theme, setTheme } = useSettings();

  const handleLogout = () => {
    logout();
  };
  
  const authPages = ['/login', '/signup', '/interests'];
  const isAuthPage = authPages.includes(pathname);
  
  const navLinks = [
    { href: "/", label: t('header.home') },
    { href: "/posts", label: "Wisdom" },
    { href: "/discussions", label: t('header.discussions') },
    { href: "/leaderboard", label: t('header.leaderboard') },
    { href: "/people", label: t('header.people') },
    { href: "/about", label: t('header.about') },
  ];

  if (isAuthPage) {
    return null; // Don't show header on auth pages
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/95 px-4 backdrop-blur-sm sm:px-6 h-[60px] flex items-center shadow-sm">
      <div className="container mx-auto flex h-full items-center">
        <Link href="/" className="mr-6 flex items-center gap-2">
            <GraduationCap className="h-7 w-7 text-primary" />
            <h1 className="text-lg font-bold font-headline hidden sm:inline-block">StudySphere</h1>
        </Link>

        {isMobile ? (
          <Sheet>
             <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="ml-auto shrink-0">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
               <SheetHeader>
                  <SheetTitle className="sr-only">Menu</SheetTitle>
                 <div className="py-4">
                  <Logo/>
                 </div>
              </SheetHeader>
              <nav className="grid gap-4 p-4">
                {navLinks.map(link => (
                  <Link key={link.href} href={link.href} className="text-lg font-medium text-muted-foreground transition-all hover:text-primary">
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        ) : (
           <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
            {navLinks.map(link => (
                 <Link key={link.href} href={link.href} className={cn(
                    "transition-colors hover:text-primary relative py-2",
                    pathname === link.href ? "text-primary" : "text-muted-foreground"
                 )}>
                    {link.label}
                    {pathname === link.href && <span className="absolute bottom-0 left-0 w-full h-0.5 rounded-full bg-primary"></span>}
                </Link>
            ))}
          </nav>
        )}

        <div className={cn("flex items-center gap-3 ml-auto")}>
           <Button variant="ghost" size="icon" className="rounded-full h-9 w-9" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          {isLoggedIn && user ? (
            <div className="flex items-center gap-3">
               <Button variant="ghost" size="icon" className="rounded-full h-9 w-9">
                  <Bell className="h-5 w-5" />
                  <span className="sr-only">Toggle notifications</span>
              </Button>
              <Button asChild className="bg-gradient-to-r from-primary to-secondary text-white rounded-lg hidden sm:flex">
                <Link href="/discussions/new"><Plus className="mr-2 h-4 w-4"/> New Discussion</Link>
              </Button>
              <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 rounded-full border py-1 pr-2 pl-1 transition-all hover:bg-muted">
                      <Avatar className="h-7 w-7">
                          <AvatarImage src={user.avatarUrl} alt={user.displayName} />
                          <AvatarFallback className="text-xs">{user.displayName.charAt(0)}</AvatarFallback>
                      </Avatar>
                  </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>{t('header.user_menu.my_account')}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild><Link href={`/profile/${user.id}`} className="flex items-center gap-2"><UserIcon className="h-4 w-4" />{t('header.user_menu.profile')}</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link href="/settings" className="flex items-center gap-2"><Settings className="h-4 w-4" />{t('header.user_menu.settings')}</Link></DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2"><LogOut className="h-4 w-4" />{t('header.user_menu.logout')}</DropdownMenuItem>
                  </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild>
                  <Link href="/login">{t('header.login')}</Link>
              </Button>
              <Button size="sm" asChild className="bg-gradient-to-r from-primary to-secondary text-white rounded-full font-bold">
                  <Link href="/login">{t('header.signup')}</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

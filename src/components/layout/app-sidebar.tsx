// src/components/layout/app-sidebar.tsx
"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import Link from 'next/link';
import { useTranslation } from "@/hooks/use-translation";
import { LayoutGrid, MessageSquare, Trophy, Info, PlusCircle, Settings, LogOut, PanelLeft } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { Button } from "../ui/button";
import Logo from "./logo";
import { useSidebar } from "../ui/sidebar";


const AppSidebar = () => {
    const pathname = usePathname();
    const { t } = useTranslation();
    const { logout } = useAuth();
    const { toggleSidebar } = useSidebar();
    
    const menuItems = [
        { href: "/dashboard", label: t('header.dashboard'), icon: LayoutGrid },
        { href: "/discussions", label: t('header.discussions'), icon: MessageSquare },
        { href: "/leaderboard", label: t('header.leaderboard'), icon: Trophy },
        { href: "/about", label: t('header.about'), icon: Info },
        { href: "/share", label: t('header.share'), icon: PlusCircle },
    ];

    return (
        <Sidebar collapsible="icon" variant="sidebar" side="left">
          <SidebarHeader className="border-b">
             <div className="h-16 flex items-center px-4">
              <SidebarTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-10 w-10">
                      <Logo />
                  </Button>
              </SidebarTrigger>
            </div>
          </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map(item => (
                <SidebarMenuItem key={item.href}>
                    <Link href={item.href}>
                        <SidebarMenuButton
                            isActive={pathname.startsWith(item.href)}
                            tooltip={item.label}
                        >
                            <item.icon />
                            <span>{item.label}</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="border-t">
          <SidebarMenu>
             <SidebarMenuItem>
                <Link href="/settings">
                    <SidebarMenuButton tooltip={t('header.user_menu.settings')}>
                        <Settings />
                        <span>{t('header.user_menu.settings')}</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton onClick={() => logout()} tooltip={t('header.user_menu.logout')}>
                    <LogOut />
                    <span>{t('header.user_menu.logout')}</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
    );
}

export default AppSidebar;

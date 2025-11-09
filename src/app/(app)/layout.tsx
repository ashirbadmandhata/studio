"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { UserRole, User } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarHeader, 
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarInset
} from '@/components/ui/sidebar';
import { UserNav } from '@/components/user-nav';
import { ThemeToggle } from '@/components/theme-toggle';
import { Skeleton } from '@/components/ui/skeleton';
import { Briefcase, LayoutDashboard, Users, FileText, Bot, Settings, LifeBuoy, LogOut, FileSpreadsheet, HandCoins, CalendarCheck, FileStack, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const adminNav = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Employees', href: '/admin/employees', icon: Users },
  { name: 'Payroll', href: '/admin/payroll', icon: HandCoins },
  { name: 'Attendance', href: '/admin/attendance', icon: CalendarCheck },
  { name: 'Leave Requests', href: '/admin/leaves', icon: FileStack },
  { name: 'Reports', href: '/admin/reports', icon: FileSpreadsheet },
  { name: 'AI Insights', href: '/admin/insights', icon: Bot },
];

const employeeNav = [
  { name: 'Dashboard', href: '/employee/dashboard', icon: LayoutDashboard },
  { name: 'My Profile', href: '/employee/profile', icon: Users },
  { name: 'Performance', href: '/employee/performance', icon: TrendingUp },
  { name: 'Leave Requests', href: '/employee/leaves', icon: FileText },
  { name: 'My Reports', href: '/employee/reports', icon: FileSpreadsheet },
  { name: 'Chat with HR', href: '/employee/chat', icon: Bot },
];

function getNavItems(role?: UserRole) {
  switch (role) {
    case 'admin':
    case 'hr':
      return adminNav;
    case 'employee':
      return employeeNav;
    default:
      return [];
  }
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen flex-col">
        <Skeleton className="h-16 w-full" />
        <div className="flex flex-1 w-full">
            <Skeleton className="hidden md:block h-full w-[280px]" />
            <div className="flex-1 p-8">
                <Skeleton className="w-full h-full rounded-lg" />
            </div>
        </div>
      </div>
    );
  }

  const navItems = getNavItems(user?.role);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg">
            <Briefcase className="h-6 w-6 text-primary" />
            <span className="font-headline text-sidebar-foreground group-data-[collapsible=icon]:hidden">PayrollZen AI</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.name}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton isActive={pathname.startsWith(item.href)} tooltip={{children: item.name}}>
                    <item.icon />
                    <span>{item.name}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip={{children: "Settings"}}>
                <Settings />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton tooltip={{children: "Support"}}>
                <LifeBuoy />
                <span>Support</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton onClick={logout} tooltip={{children: "Logout"}}>
                <LogOut />
                <span>Logout</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="relative ml-auto flex-1 md:grow-0">
             {/* Can be a search bar */}
          </div>
          <ThemeToggle />
          <UserNav user={user} />
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-0">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}

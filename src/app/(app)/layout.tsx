
'use client';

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
  SidebarInset,
  useSidebar
} from '@/components/ui/sidebar';
import { UserNav } from '@/components/user-nav';
import { ThemeToggle } from '@/components/theme-toggle';
import { Skeleton } from '@/components/ui/skeleton';
import { Rocket, LayoutDashboard, Users, FileText, Bot, Settings, LifeBuoy, LogOut, FileSpreadsheet, HandCoins, CalendarCheck, FileStack, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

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

function MobileNav({ user, logout }: { user: User, logout: () => void }) {
    const { setOpenMobile } = useSidebar();
    const pathname = usePathname();
    const navItems = getNavItems(user.role);

    return (
        <Sidebar>
            <SidebarHeader className="flex items-center justify-between border-b p-4">
                <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg">
                    <Rocket className="h-6 w-6 text-primary" />
                    <span className="font-headline text-sidebar-foreground">optai</span>
                </Link>
                <DropdownMenu>
                    <DropdownMenuTrigger>
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={user.avatar} alt={user.name} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 bg-sidebar border-sidebar-border text-sidebar-foreground">
                         <DropdownMenuLabel className="font-normal">
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium leading-none">{user.name}</p>
                                <p className="text-xs leading-none text-muted-foreground">
                                {user.email}
                                </p>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator className="bg-sidebar-border"/>
                        <DropdownMenuItem onClick={logout} className="focus:bg-sidebar-accent focus:text-sidebar-accent-foreground">
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Logout</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarHeader>
            <SidebarContent className="p-4">
                <SidebarMenu>
                    {navItems.map((item) => (
                    <SidebarMenuItem key={item.name} onClick={() => setOpenMobile(false)}>
                        <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)} size="lg">
                            <Link href={item.href}>
                                <item.icon />
                                <span>{item.name}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
        </Sidebar>
    )
}

function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const { isMobile } = useSidebar();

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
  
  if (isMobile) {
      return (
        <>
            <MobileNav user={user} logout={logout} />
             <SidebarInset>
                <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
                    <SidebarTrigger />
                     <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg md:hidden">
                        <Rocket className="h-6 w-6 text-primary" />
                        <span className="font-headline">optai</span>
                    </Link>
                    <div className="ml-auto">
                        <ThemeToggle />
                    </div>
                </header>
                <main className="flex-1 p-4 sm:px-6 sm:py-0">{children}</main>
            </SidebarInset>
        </>
      )
  }

  return (
    <>
      <Sidebar>
        <SidebarHeader>
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg">
            <Rocket className="h-6 w-6 text-primary" />
            <span className="font-headline text-sidebar-foreground group-data-[collapsible=icon]:hidden">optai</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)} tooltip={{children: item.name}}>
                   <Link href={item.href}>
                        <item.icon />
                        <span>{item.name}</span>
                    </Link>
                </SidebarMenuButton>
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
    </>
  );
}


export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </SidebarProvider>
  )
}

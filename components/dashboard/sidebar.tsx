'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Package, 
  Heart, 
  MessageSquare, 
  Settings, 
  LogOut,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { name: 'Tableau de bord', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Mes annonces', href: '/dashboard/listings', icon: Package },
  { name: 'Favoris', href: '/dashboard/favorites', icon: Heart },
  { name: 'Messages', href: '/dashboard/messages', icon: MessageSquare },
  { name: 'Paramètres', href: '/dashboard/settings', icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-border bg-background lg:block">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center border-b border-border px-4">
          <Link href="/" className="inline-block">
            <Image 
              src="/images/logo.png" 
              alt="Kayshaloc" 
              width={130} 
              height={45} 
              className="h-10 w-auto"
            />
          </Link>
        </div>

        {/* New Listing Button */}
        <div className="p-4">
          <Button className="w-full gap-2" asChild>
            <Link href="/publier">
              <Plus className="h-4 w-4" />
              Nouvelle annonce
            </Link>
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="border-t border-border p-4">
          <div className="flex items-center gap-3 rounded-lg px-3 py-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <span className="text-sm font-medium text-primary">JD</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">Jean Dupont</p>
              <p className="text-xs text-muted-foreground">jean@example.com</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="mt-2 w-full justify-start gap-2 text-muted-foreground hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            Déconnexion
          </Button>
        </div>
      </div>
    </aside>
  );
}

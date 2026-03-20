'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Package, 
  Heart, 
  MessageSquare, 
  Settings,
  Menu,
  X,
  Plus,
  LogOut
} from 'lucide-react';

const navItems = [
  { name: 'Tableau de bord', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Mes annonces', href: '/dashboard/listings', icon: Package },
  { name: 'Favoris', href: '/dashboard/favorites', icon: Heart },
  { name: 'Messages', href: '/dashboard/messages', icon: MessageSquare },
  { name: 'Paramètres', href: '/dashboard/settings', icon: Settings },
];

export function DashboardMobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Header */}
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-border bg-background px-4 lg:hidden">
        <Link href="/" className="inline-block">
          <Image 
            src="/images/logo.png" 
            alt="Kayshaloc" 
            width={120} 
            height={42} 
            className="h-9 w-auto"
          />
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-50 w-72 bg-background p-4 shadow-xl lg:hidden">
            <div className="flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* New Listing Button */}
            <div className="mb-4 mt-2">
              <Button className="w-full gap-2" asChild onClick={() => setIsOpen(false)}>
                <Link href="/publier">
                  <Plus className="h-4 w-4" />
                  Nouvelle annonce
                </Link>
              </Button>
            </div>

            {/* Navigation */}
            <nav className="space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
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
            <div className="absolute bottom-0 left-0 right-0 border-t border-border p-4">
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
        </>
      )}
    </>
  );
}

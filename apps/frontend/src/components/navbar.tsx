'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './theme-toggle';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const isAuthenticated =
    typeof window !== 'undefined' && localStorage.getItem('token');

  return (
    <nav className="border-b">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="text-xl font-bold">
              Monorepo App
            </Link>
            <div className="hidden md:flex gap-4">
              <Link
                href="/"
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary',
                  pathname === '/' ? 'text-foreground' : 'text-muted-foreground'
                )}
              >
                Home
              </Link>
              {isAuthenticated ? (
                <Link
                  href="/dashboard"
                  className={cn(
                    'text-sm font-medium transition-colors hover:text-primary',
                    pathname === '/dashboard'
                      ? 'text-foreground'
                      : 'text-muted-foreground'
                  )}
                >
                  Dashboard
                </Link>
              ) : (
                <Link
                  href="/login"
                  className={cn(
                    'text-sm font-medium transition-colors hover:text-primary',
                    pathname === '/login'
                      ? 'text-foreground'
                      : 'text-muted-foreground'
                  )}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}


import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center space-y-8">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Welcome to Monorepo Boilerplate
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A complete monorepo setup with NestJS backend, Next.js frontend, and
          shared packages using Turborepo and pnpm workspaces.
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild>
            <Link href="/login">Get Started</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard">Dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}


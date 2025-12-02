export function Footer() {
  return (
    <footer className="border-t py-6">
      <div className="container mx-auto px-4">
        <div className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Monorepo Boilerplate. All rights reserved.
        </div>
      </div>
    </footer>
  );
}


import { Button, Link } from "@heroui/react";

import { Logo } from "@/components/brand/logo";

const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "Overview", href: "#overview" },
  { label: "Principles", href: "#principles" },
] as const;

export function Navbar() {
  return (
    <header className="border-b border-border bg-white">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-text-secondary hover:text-text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button type="button" size="sm" className="bg-black text-white">
          Get started
        </Button>
      </div>
    </header>
  );
}

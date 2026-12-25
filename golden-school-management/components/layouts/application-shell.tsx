import type { ReactNode } from "react";

import { Navbar } from "@/components/navigation/navbar";

type ApplicationShellProps = {
  children: ReactNode;
};

export function ApplicationShell({ children }: ApplicationShellProps) {
  return (
    <div className="min-h-screen bg-white text-text-primary">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {children}
      </main>

      <footer id="principles" className="border-t border-border bg-surface">
        <div className="mx-auto w-full max-w-7xl px-5 py-5 text-sm text-text-secondary sm:px-8">
          Golden School Management
        </div>
      </footer>
    </div>
  );
}

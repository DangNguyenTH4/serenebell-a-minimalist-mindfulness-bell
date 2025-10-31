import React from 'react';
import { ThemeToggle } from '@/components/ThemeToggle';
type MinimalLayoutProps = {
  children: React.ReactNode;
};
export function MinimalLayout({ children }: MinimalLayoutProps): JSX.Element {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-background text-foreground p-4 sm:p-6 lg:p-8 transition-colors duration-300">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem] dark:bg-neutral-950 dark:bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#d5c5ff,transparent)] dark:bg-[radial-gradient(circle_500px_at_50%_200px,#382d61,transparent)]" />
      </div>
      <ThemeToggle className="absolute top-4 right-4 md:top-6 md:right-6" />
      <main className="w-full">
        {children}
      </main>
      <footer className="absolute bottom-4 text-center text-sm text-muted-foreground w-full">
        <p>Built with ❤️ at Cloudflare</p>
      </footer>
    </div>
  );
}
import Link from "next/link";

import { TrustlessWorkLogo } from "@/components/marketing/TrustlessWorkLogo";

const navLinks = [
  {
    href: "https://docs.trustlesswork.com/trustless-work",
    label: "Docs",
  },
  {
    href: "https://www.trustlesswork.com/",
    label: "Trustless Work",
  },
] as const;

export const SiteHeader = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Trustless Work — home"
        >
          <TrustlessWorkLogo />
          <span className="text-lg font-bold tracking-tight sm:text-xl">
            Trustless Work
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground hover:underline"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/#demo-routes"
            className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            View demo
          </Link>
        </nav>

        <Link
          href="/#demo-routes"
          className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground md:hidden"
        >
          Demo
        </Link>
      </div>
    </header>
  );
};

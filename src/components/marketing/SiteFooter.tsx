import Link from "next/link";

import { TrustlessWorkLogo } from "@/components/marketing/TrustlessWorkLogo";

export const SiteFooter = () => {
  return (
    <footer className="mt-auto border-t border-border bg-background/60">
      <div className="container mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="flex items-start gap-3">
          <TrustlessWorkLogo size={32} className="size-8 shrink-0 rounded-md" />
          <div>
            <p className="text-sm font-semibold text-foreground">
              Trustless Work
            </p>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">
              Smart, open-source escrows for agile, milestone-based stablecoin
              payments.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <a
            href="https://docs.trustlesswork.com/trustless-work"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground/80 hover:text-foreground hover:underline"
          >
            Documentation
          </a>
          <a
            href="https://www.trustlesswork.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground/80 hover:text-foreground hover:underline"
          >
            trustlesswork.com
          </a>
          <Link
            href="/"
            className="font-medium text-foreground/80 hover:text-foreground hover:underline"
          >
            Template home
          </Link>
        </div>
      </div>
    </footer>
  );
};

import Link from "next/link";

import { MarketingLayout } from "@/components/marketing/MarketingLayout";

const DEMO_PRODUCT_SLUG = "design-audit";
const DEMO_ORDER_ID = "order_design_audit_001";

const flowSteps = [
  "Pay with escrow",
  "Deposit USDC",
  "Deliver work",
  "Approve delivery",
  "Release payment",
] as const;

const demoLinks = [
  {
    href: `/demo/product/${DEMO_PRODUCT_SLUG}`,
    tag: "Product",
    title: "Start from a listing",
    description:
      "Service details, trust copy, and the widget in create mode — like a marketplace product page.",
  },
  {
    href: `/demo/orders/${DEMO_ORDER_ID}/buyer`,
    tag: "Buyer",
    title: "Fund and release",
    description:
      "Deposit stablecoin, review delivery, approve, and release when conditions are met.",
  },
  {
    href: `/demo/orders/${DEMO_ORDER_ID}/seller`,
    tag: "Seller",
    title: "Deliver with proof",
    description:
      "See secured funds, mark work complete, and attach delivery evidence.",
  },
  {
    href: `/demo/orders/${DEMO_ORDER_ID}/admin`,
    tag: "Platform",
    title: "Roles and fees",
    description:
      "Escrow status, role mapping, fee breakdown, and debug payload preview.",
  },
] as const;

export default function Home() {
  return (
    <MarketingLayout>
      <main className="flex-1">
        <section className="container mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className="rounded-full border border-border bg-card/80 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground backdrop-blur-sm">
              Payment widget template
            </p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Escrow-protected payments,{" "}
              <span className="text-primary">made embeddable.</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Add milestone-based stablecoin escrow to your app without writing
              smart contracts — pay, hold, deliver, approve, and release in one
              drop-in flow.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href="https://docs.trustlesswork.com/trustless-work"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
              >
                Explore docs
              </a>
              <Link
                href="#demo-routes"
                className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                How it works →
              </Link>
            </div>
          </div>
        </section>

        <section className="container mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-card/70 p-6 shadow-sm backdrop-blur-sm sm:p-8">
            <h2 className="text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Milestone flow
            </h2>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {flowSteps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-center gap-3 rounded-xl border border-border bg-background/80 px-4 py-3"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <span className="text-left text-sm font-medium text-foreground">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="demo-routes"
          className="container mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Pick your demo journey
            </h2>
            <p className="mt-3 text-muted-foreground">
              Placeholder screens for each persona — full mock flows ship in a
              later milestone. Routes are wired today so you can navigate the
              shell.
            </p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {demoLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {link.tag}
                  </span>
                  <span className="mt-3 text-lg font-semibold text-foreground group-hover:text-primary">
                    {link.title}
                  </span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {link.description}
                  </span>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    View details
                    <span
                      aria-hidden
                      className="transition-transform group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                  <span className="mt-3 font-mono text-xs text-muted-foreground/80">
                    {link.href}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </MarketingLayout>
  );
}

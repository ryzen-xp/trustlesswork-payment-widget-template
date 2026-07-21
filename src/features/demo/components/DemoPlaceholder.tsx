import Link from "next/link";

type DemoPlaceholderProps = {
  title: string;
  description: string;
};

export const DemoPlaceholder = ({
  title,
  description,
}: DemoPlaceholderProps) => {
  return (
    <div className="container mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border bg-card/80 p-6 shadow-sm backdrop-blur-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Demo preview
        </p>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
        <p className="mt-5 rounded-xl border border-border bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
          Full demo content ships in a later milestone. This route is wired so
          you can navigate the app shell today.
        </p>
      </div>
      <Link
        href="/"
        className="text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        ← Back to landing
      </Link>
    </div>
  );
};

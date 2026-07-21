export const SiteBackground = () => {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 mask-vertical-fade"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-background dark:from-gray-900 dark:to-background" />
      <div className="absolute inset-0 opacity-[0.35] dark:opacity-20">
        <svg
          className="size-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="tw-grid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-primary/15"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tw-grid)" />
        </svg>
      </div>
    </div>
  );
};

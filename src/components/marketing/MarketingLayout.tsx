import { SiteBackground } from "@/components/marketing/SiteBackground";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteHeader } from "@/components/marketing/SiteHeader";

type MarketingLayoutProps = {
  children: React.ReactNode;
};

export const MarketingLayout = ({ children }: MarketingLayoutProps) => {
  return (
    <div className="relative isolate flex min-h-screen flex-col">
      <SiteBackground />
      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </div>
    </div>
  );
};

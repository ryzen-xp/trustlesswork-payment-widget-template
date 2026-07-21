import { MarketingLayout } from "@/components/marketing/MarketingLayout";

type DemoLayoutProps = {
  children: React.ReactNode;
};

export default function DemoLayout({ children }: DemoLayoutProps) {
  return <MarketingLayout>{children}</MarketingLayout>;
}

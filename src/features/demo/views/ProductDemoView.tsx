import { DemoPlaceholder } from "@/features/demo/components/DemoPlaceholder";

type ProductDemoViewProps = {
  slug: string;
};

export const ProductDemoView = ({ slug }: ProductDemoViewProps) => {
  return (
    <DemoPlaceholder
      title={`Product: ${slug}`}
      description="Service details, trust copy, and the payment widget in create mode will appear here."
    />
  );
};

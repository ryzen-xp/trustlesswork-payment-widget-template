import { DemoPlaceholder } from "@/features/demo/components/DemoPlaceholder";

type SellerOrderViewProps = {
  orderId: string;
};

export const SellerOrderView = ({ orderId }: SellerOrderViewProps) => {
  return (
    <DemoPlaceholder
      title={`Seller order ${orderId}`}
      description="Funding status, deliver action, and delivery evidence will appear here."
    />
  );
};

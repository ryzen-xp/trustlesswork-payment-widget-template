import { DemoPlaceholder } from "@/features/demo/components/DemoPlaceholder";

type BuyerOrderViewProps = {
  orderId: string;
};

export const BuyerOrderView = ({ orderId }: BuyerOrderViewProps) => {
  return (
    <DemoPlaceholder
      title={`Buyer order ${orderId}`}
      description="Order summary, escrow status, and buyer actions (deposit, approve, release) will appear here."
    />
  );
};

import { DemoPlaceholder } from "@/features/demo/components/DemoPlaceholder";

type AdminOrderViewProps = {
  orderId: string;
};

export const AdminOrderView = ({ orderId }: AdminOrderViewProps) => {
  return (
    <DemoPlaceholder
      title={`Admin order ${orderId}`}
      description="Role mapping, fee breakdown, release status, and debug payload preview will appear here."
    />
  );
};

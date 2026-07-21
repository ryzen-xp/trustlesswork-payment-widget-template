import { BuyerOrderView } from "@/features/demo/views/BuyerOrderView";

type BuyerOrderPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BuyerOrderPage({ params }: BuyerOrderPageProps) {
  const { id } = await params;

  return <BuyerOrderView orderId={id} />;
}

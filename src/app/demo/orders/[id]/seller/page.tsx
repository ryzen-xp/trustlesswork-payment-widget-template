import { SellerOrderView } from "@/features/demo/views/SellerOrderView";

type SellerOrderPageProps = {
  params: Promise<{ id: string }>;
};

export default async function SellerOrderPage({ params }: SellerOrderPageProps) {
  const { id } = await params;

  return <SellerOrderView orderId={id} />;
}

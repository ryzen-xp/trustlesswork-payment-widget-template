import { AdminOrderView } from "@/features/demo/views/AdminOrderView";

type AdminOrderPageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminOrderPage({ params }: AdminOrderPageProps) {
  const { id } = await params;

  return <AdminOrderView orderId={id} />;
}

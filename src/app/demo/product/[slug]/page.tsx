import { ProductDemoView } from "@/features/demo/views/ProductDemoView";

type ProductDemoPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDemoPage({ params }: ProductDemoPageProps) {
  const { slug } = await params;

  return <ProductDemoView slug={slug} />;
}

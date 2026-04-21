import ProductDisplay from "@/components/product/ProductDisplay";
import Testimonials from "@/components/home/Testimonials";
import WaterReportSection from "@/components/home/WaterReportSection";

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;

  return (
    <>
      <ProductDisplay handle={handle} />
      <Testimonials />
      <WaterReportSection />
    </>
  );
}


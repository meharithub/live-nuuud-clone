import WaterQuality from "@/components/pages/WaterQuality";
import Ambassador from "@/components/pages/Ambassador";
import HowToInstall from "@/components/pages/HowToInstall";
import { notFound } from "next/navigation";

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  switch (slug) {
    case "water-quality":
      return <WaterQuality />;
    case "ambassador":
      return <Ambassador />;
    case "how-to-install":
      return <HowToInstall />;
    default:
      notFound();
  }
}


import { notFound } from "next/navigation";
import { getCmsServiceCategory } from "@/lib/cms";
import { ServiceCategoryGrid } from "@/components/sections/ServiceCategoryGrid";

export default function CategoryPage() {
  const category = getCmsServiceCategory("direct-taxation");
  if (!category) notFound();
  return <ServiceCategoryGrid category={category} />;
}

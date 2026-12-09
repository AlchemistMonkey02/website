import { notFound } from "next/navigation";
import { allServiceCategories } from "@/data/allServiceCategories";
import { ServiceCategoryGrid } from "@/components/sections/ServiceCategoryGrid";

export default function CategoryPage() {
  const category = allServiceCategories.find((c) => c.categorySlug === "ecommerce-marketplaces");
  if (!category) notFound();
  return <ServiceCategoryGrid category={category} />;
}

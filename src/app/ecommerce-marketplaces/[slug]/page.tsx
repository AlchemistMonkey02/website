import { notFound } from "next/navigation";
import { allServiceCategories } from "@/data/allServiceCategories";
import { ServiceCategoryDetail } from "@/components/sections/ServiceCategoryDetail";

export function generateStaticParams() {
  const category = allServiceCategories.find((c) => c.categorySlug === "ecommerce-marketplaces");
  return (category?.items || []).map((item) => ({ slug: item.slug }));
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = allServiceCategories.find((c) => c.categorySlug === "ecommerce-marketplaces");
  const service = category?.items.find((i) => i.slug === slug);
  if (!category || !service) notFound();
  return <ServiceCategoryDetail category={category} service={service} />;
}

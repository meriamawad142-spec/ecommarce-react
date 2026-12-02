import { Suspense } from "react";
import { getCategoryById } from "@/api/services/routemisr.service";
import Section from "@/app/_components/Section/Section";
import Image from "next/image";
import DisplayProducts from "./../../_components/DisplayProducts/DisplayProducts";
import ProductsLoading from "./../../_components/ProductsLoading/ProductsLoading";
import CategoryProducts from "@/app/_components/CategoryProducts/CategoryProducts";
import ActiveFilters from "@/app/_components/ActiveFilters/ActiveFilters";
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const category = await getCategoryById(id);

  if (!category) {
    return <p className="container mx-auto px-4 my-8">Category not found</p>;
  }

  return (
    <>
      <Section
        title={category.name}
        description={`Browse products in ${category.name}`}
        icon={
          <Image
            src={category.image}
            alt={category.name}
            width={40}
            height={40}
            className="h-10 w-10 rounded-lg object-cover"
          />
        }
        parent={{ label: "Categories", href: "/categories" }}
      />

    <div className="container mx-auto px-4 my-8">
  <ActiveFilters name={category.name} />

  <Suspense fallback={<ProductsLoading />}>
    <CategoryProducts id={id} />
  </Suspense>
</div>
    </>
  );
}
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FaTags } from "react-icons/fa";
import { getBrandById } from "@/api/services/routemisr.service";
import Section from "@/app/_components/Section/Section";
import ActiveFilters from "@/app/_components/ActiveFilters/ActiveFilters";
import BrandProducts from "@/app/_components/BrandProducts/BrandProducts";
import ProductsLoading from "@/app/_components/ProductsLoading/ProductsLoading";

export default async function BrandPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const brand = await getBrandById(id);

  if (!brand) notFound();

  return (
    <>
      <Section
        title={brand.name}
        description={`Shop ${brand.name} products`}
        icon={
          <Image
            src={brand.image}
            alt={brand.name}
            width={40}
            height={40}
            className="h-10 w-10 rounded-lg bg-white object-contain"
          />
        }
        parent={{ label: "Brands", href: "/brands" }}
      />

      <div className="container mx-auto my-8 px-4">
        <ActiveFilters
          name={brand.name}
          icon={<FaTags className="h-4 w-4" />}
          clearHref="/brands"
          color="purple"
        />

        <Suspense fallback={<ProductsLoading />}>
          <BrandProducts id={id} />
        </Suspense>
      </div>
    </>
  );
}
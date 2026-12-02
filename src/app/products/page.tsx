import { FaBoxOpen } from "react-icons/fa";
import FeaturedProducts from "../_components/FeaturedProducts/FeaturedProducts";
import Section from "../_components/Section/Section";
import { Suspense } from "react";
import ProductsLoading from "../_components/ProductsLoading/ProductsLoading";

export default function Shop() {
  return (
    <>
      <Section
        title="All Products"
        description="Explore our complete product collection"
        icon={<FaBoxOpen />}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="p-4 text-sm text-gray-500">
          Showing 40 products
        </div>

        <Suspense fallback={<ProductsLoading />}>
          <FeaturedProducts />
        </Suspense>
      </div>
    </>
  );
}
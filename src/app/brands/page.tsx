import { Suspense } from "react";
import { FaTags } from "react-icons/fa";
import Section from "../_components/Section/Section";
import BrandsList from "../_components/BrandsList/BrandsList";
import ProductsLoading from "../_components/ProductsLoading/ProductsLoading";


export default function Brands() {
  return (
    <>
      <Section
        title="Top Brands"
        description="Shop from your favorite brands"
        icon={<FaTags />}
        color="purple"
      />

      <div className="container mx-auto my-8 px-4">
        <Suspense fallback={<ProductsLoading />}>
          <BrandsList />
        </Suspense>
      </div>
    </>
  );
}
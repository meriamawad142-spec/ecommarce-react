import { getProductsByBrand } from "@/api/services/routemisr.service";
import DisplayProducts from "../DisplayProducts/DisplayProducts";

export default async function BrandProducts({ id }: { id: string }) {
  const products = await getProductsByBrand(id);

  return (
    <>
      <p className="mb-6 text-gray-600">
        Showing {products.length} products
      </p>
      <DisplayProducts products={products} />
    </>
  );
}
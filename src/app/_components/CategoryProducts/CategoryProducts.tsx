import { getProductsByCategory } from "@/api/services/routemisr.service";
import DisplayProducts from "@/app/_components/DisplayProducts/DisplayProducts";

export default async function CategoryProducts({
  id,
}: {
  id: string;
}) {
  const products = await getProductsByCategory(id);

  return <DisplayProducts products={products} />;
}
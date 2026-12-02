// app/_components/BrandsList/BrandsList.tsx
import Image from "next/image";
import { getAllBrands } from "@/api/services/routemisr.service";
import Link from "next/link";
export default async function BrandsList() {
  const brands = await getAllBrands();

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
    {brands.map((brand) => (
  <Link
    key={brand._id}
    href={`/brands/${brand._id}`}
    className="flex flex-col items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-lg"
  >
    <Image
      src={brand.image}
      alt={brand.name}
      width={200}
      height={200}
      className="h-32 w-full rounded-xl bg-gray-50 object-contain p-2"
    />
    <span className="font-semibold text-slate-800">{brand.name}</span>
  </Link>
))}
    </div>
  );
}
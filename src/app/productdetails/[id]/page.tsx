import Link from "next/link";
import { notFound } from "next/navigation";
import { FiHome, FiChevronRight } from "react-icons/fi";
import ProductGallery from "@/app/_components/ProductGallery/ProductGallery";
import ProductInfo from "@/app/_components/ProductInfo/ProductInfo";
import ProductTabs from "@/app/_components/ProductTabs/ProductTabs";
import RelatedProducts from "@/app/_components/RelatedProducts/RelatedProducts";

const API = "https://ecommerce.routemisr.com/api/v1";

async function getProduct(id: string) {
  const res = await fetch(`${API}/products/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return (await res.json()).data;
}

async function getRelated(categoryId: string, currentId: string) {
  try {
    const res = await fetch(`${API}/products?category[in]=${categoryId}`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = await res.json();
    return (json.data ?? []).filter((p: any) => p._id !== currentId);
  } catch {
    return [];
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  const related = await getRelated(product.category?._id, product._id);
  const images: string[] = [product.imageCover, ...(product.images ?? [])];
  const sub = product.subcategory?.[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <Link href="/" className="flex items-center gap-1.5 hover:text-green-600">
          <FiHome /> Home
        </Link>
        {product.category && (
          <>
            <FiChevronRight />
            <span>{product.category.name}</span>
          </>
        )}
        {sub && (
          <>
            <FiChevronRight />
            <span>{sub.name}</span>
          </>
        )}
        <FiChevronRight />
        <span className="font-medium text-gray-900">{product.title}</span>
      </nav>

      {/* Gallery + Info */}
      <div className="grid gap-6 lg:grid-cols-[460px_1fr]">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <ProductGallery images={images} title={product.title} />
        </div>
        <div className="rounded-2xl border bg-white p-8 shadow-sm">
          <ProductInfo product={product} />
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-12">
        <ProductTabs product={product} />
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-14">
          <RelatedProducts products={related} />
        </div>
      )}
    </div>
  );
}
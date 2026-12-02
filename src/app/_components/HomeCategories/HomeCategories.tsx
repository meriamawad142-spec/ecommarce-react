import Image from "next/image";
import Link from "next/link";
import Title from "../Title/Title";
import { FaArrowRight } from "react-icons/fa";
import { getAllCategories } from "@/api/services/routemisr.service";

export default async function HomeCategories({
  detailed = false,
}: {
  detailed?: boolean;
}) {
  const categories = await getAllCategories();

  return (
    <div className="my-8 container px-4 mx-auto">
      {/* Section header (home only) */}
      {!detailed && (
        <div className="flex items-center justify-between">
          <Title word="Shop By" word2="Category" />

          <Link
            href="/categories"
            className="flex items-center gap-2 font-medium text-green-600 transition hover:text-green-700"
          >
            View All Categories
            <FaArrowRight className="text-sm" />
          </Link>
        </div>
      )}

      <div
        className={
          detailed
            ? "grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
            : "mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-6"
        }
      >
        {categories.map((category) => (
          <Link
            key={category._id}
            href={`/categories/${category._id}`}
            className={
              detailed
                ? "group flex flex-col  rounded-2xl  items-center border border-gray-100 p-4 sm:p-6 shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-300 hover:-translate-y-1"
                : "group flex min-h-[200px] flex-col items-center justify-center gap-4 rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md lg:h-[222px]"
            }
          >
            <div
              className={
                detailed
                  ? "w-full aspect-square rounded-xl overflow-hidden bg-gray-50 mb-4"
                  : "h-24 w-24 shrink-0 overflow-hidden rounded-full bg-gray-50 lg:h-[120px] lg:w-[120px]"
              }
            >
              <Image
                src={category.image}
                alt={category.name}
                width={300}
                height={300}
                className={
                  detailed
                    ? "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    : "h-full w-full object-cover"
                }
              />
            </div>

            <span
              className={
                detailed
                  ? "text-xl font-bold text-slate-900 group-hover:text-green-600"
                  : "text-center text-lg text-slate-700 transition group-hover:text-green-600 lg:text-xl"
              }
            >
              {category.name}
            </span>

            {detailed && (
              <div className="flex justify-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-primary-600 flex items-center gap-1 ">
                  View Subcategories
                </span>
                <FaArrowRight className=" text-primary-600" />
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
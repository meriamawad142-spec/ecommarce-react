"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";
import Title from "@/app/_components/Title/Title";
import AddBtn from "@/app/_components/AddBtn/AddBTn";
import WishlistBtn from "@/app/_components/WishlistBtn/WishlistBtn";

import "swiper/css";

export default function RelatedProducts({ products }: { products: any[] }) {
  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <Title word="You May Also" word2="Like" />
        <div className="flex gap-3">
          <button
            aria-label="Previous"
            className="rp-prev flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 transition hover:bg-green-600 hover:text-white disabled:opacity-40"
          >
            <FiChevronLeft size={20} />
          </button>
          <button
            aria-label="Next"
            className="rp-next flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 transition hover:bg-green-600 hover:text-white disabled:opacity-40"
          >
            <FiChevronRight size={20} />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation={{ prevEl: ".rp-prev", nextEl: ".rp-next" }}
        spaceBetween={20}
        slidesPerView={1.2}
        breakpoints={{
          540: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }}
        className="!pb-4"
      >
        {products.map((p) => (
          <SwiperSlide key={p._id} className="!h-auto">
            <div className="relative flex h-full flex-col rounded-xl border bg-white p-4 transition hover:shadow-lg">
              <WishlistBtn
                productId={p._id}
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow"
              />

              <Link href={`/products/${p._id}`} className="block">
                <img
                  src={p.imageCover}
                  alt={p.title}
                  loading="lazy"
                  className="h-56 w-full object-contain"
                />
                <p className="mt-4 text-sm text-gray-500">{p.category?.name}</p>
                <h3 className="line-clamp-1 text-lg text-slate-800">{p.title}</h3>
                <div className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                  <FiStar className="fill-yellow-400 text-yellow-400" />
                  {p.ratingsAverage} ({p.ratingsQuantity})
                </div>
              </Link>

              <div className="mt-auto flex items-center justify-between pt-4">
                <span className="text-xl font-bold text-slate-900">{p.price} EGP</span>
                {/* لو AddBtn عندك ليها variant صغيرة (أيقونة +) استخدمها هنا */}
                <AddBtn product={p} variant="icon" />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
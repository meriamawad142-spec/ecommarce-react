import React from "react";
import { ProductType } from "./../../../api/types/product.type";
import { FaStar, FaRegStar } from "react-icons/fa";
import { FiRefreshCw, FiEye } from "react-icons/fi";
import AddBtn from "../AddBtn/AddBTn";
import WishlistBtn from "@/app/_components/WishlistBtn/WishlistBtn";
import Link from "next/link";

export default function ProductCart({ product }: { product: ProductType }) {
  const hasDiscount =
    product.priceAfterDiscount !== undefined &&
    product.priceAfterDiscount < product.price;

  const discountPercent = hasDiscount
    ? Math.round((1 - product.priceAfterDiscount! / product.price) * 100)
    : 0;

  const rating = Math.round(product.ratingsAverage || 0);

  const sideBtn =
    "flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white text-xl text-gray-700 shadow-sm ring-1 ring-gray-100 transition hover:text-green-600";

  return (
    <div className="relative flex h-full flex-col rounded-xl border border-gray-200 bg-white p-6 transition hover:shadow-md">
      {/* Discount badge */}
      {hasDiscount && (
        <span className="absolute left-4 top-4 z-10 rounded bg-red-500 px-2 py-1 text-xs font-semibold text-white">
          -{discountPercent}%
        </span>
      )}

      {/* Side actions */}
      <div className="absolute right-3 top-3 z-10 flex flex-col gap-3">
        <WishlistBtn productId={product._id} className={sideBtn} />

        <button type="button" aria-label="Compare" className={sideBtn}>
          <FiRefreshCw />
        </button>

        <Link
          href={`/productdetails/${product.id}`}
          aria-label="View details"
          className={sideBtn}
        >
          <FiEye />
        </Link>
      </div>

      {/* Image */}
      <div className="flex h-64 items-center justify-center overflow-hidden xl:h-80">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageCover}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Info */}
      <div className="mt-6 flex flex-1 flex-col">
        <p className="text-base text-gray-500">{product.category?.name}</p>

        <h2 className="mt-1 line-clamp-2 text-xl font-medium text-gray-800">
          <Link href={`/productdetails/${product.id}`}>{product.title}</Link>
        </h2>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-2">
          <div className="flex items-center gap-0.5 text-xl text-yellow-400">
            {[1, 2, 3, 4, 5].map((star) =>
              star <= rating ? (
                <FaStar key={star} />
              ) : (
                <FaRegStar key={star} />
              )
            )}
          </div>
          <span className="text-base text-gray-500">
            {product.ratingsAverage} ({product.ratingsQuantity})
          </span>
        </div>

        {/* Price + add button */}
        <div className="mt-auto flex items-center justify-between pt-5">
          {hasDiscount ? (
            <div className="flex flex-col leading-tight">
              <span className="text-2xl font-bold text-green-600">
                {product.priceAfterDiscount} EGP
              </span>
              <span className="text-sm text-gray-400 line-through">
                {product.price} EGP
              </span>
            </div>
          ) : (
            <span className="text-2xl font-bold text-gray-900">
              {product.price} EGP
            </span>
          )}

          <AddBtn
            product={product}
            variant="icon"
            className="!h-[60px] !w-[60px] !text-2xl"
          />
        </div>
      </div>
    </div>
  );
}
"use client";

import { useState } from "react";
import {
  FiMinus, FiPlus, FiShare2, FiZap, FiTruck, FiRefreshCw, FiShield, FiStar,
} from "react-icons/fi";
import AddBtn from "@/app/_components/AddBtn/AddBTn";
import WishlistBtn from "@/app/_components/WishlistBtn/WishlistBtn";

export default function ProductInfo({ product }: { product: any }) {
  const [qty, setQty] = useState(1);

  const stock: number = product.quantity ?? 0;
  const inStock = stock > 0;

  // لو فيه priceAfterDiscount يبقى هو السعر الحالي والـ price هو القديم
  const hasDiscount =
    product.priceAfterDiscount && product.priceAfterDiscount < product.price;
  const current: number = hasDiscount ? product.priceAfterDiscount : product.price;
  const old: number | null = hasDiscount ? product.price : null;
  const discount = old ? Math.round(((old - current) / old) * 100) : 0;

  const rating = Math.round(product.ratingsAverage ?? 0);

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: product.title, url: location.href });
      else await navigator.clipboard.writeText(location.href);
    } catch {}
  };

  return (
    <div>
      {/* Badges */}
      <div className="flex flex-wrap gap-2 text-sm">
        {product.category && (
          <span className="rounded-full bg-green-50 px-4 py-1.5 text-green-700">
            {product.category.name}
          </span>
        )}
        {product.brand && (
          <span className="rounded-full bg-gray-100 px-4 py-1.5 text-gray-700">
            {product.brand.name}
          </span>
        )}
      </div>

      <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
        {product.title}
      </h1>

      {/* Rating */}
      <div className="mt-3 flex items-center gap-3 text-gray-600">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((s) => (
            <FiStar
              key={s}
              size={20}
              className={s <= rating ? "fill-yellow-400 text-yellow-400" : "text-yellow-400"}
            />
          ))}
        </div>
        <span>
          {product.ratingsAverage} ({product.ratingsQuantity} reviews)
        </span>
      </div>

      {/* Price */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className="text-4xl font-bold text-slate-900">{current} EGP</span>
        {old && (
          <>
            <span className="text-lg text-gray-400 line-through">{old} EGP</span>
            <span className="rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white">
              Save {discount}%
            </span>
          </>
        )}
      </div>

      {/* Stock */}
      <span
        className={`mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm ${
          inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
        }`}
      >
        <span className={`h-2.5 w-2.5 rounded-full ${inStock ? "bg-green-500" : "bg-red-500"}`} />
        {inStock ? "In Stock" : "Out of Stock"}
      </span>

      <p className="mt-6 border-t pt-6 text-gray-600">{product.description}</p>

      {/* Quantity */}
      <p className="mb-2 mt-6 text-gray-600">Quantity</p>
      <div className="flex items-center gap-4">
        <div className="flex items-center rounded-xl border-2">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1}
            className="p-4 disabled:opacity-40"
            aria-label="Decrease quantity"
          >
            <FiMinus />
          </button>
          <span className="w-12 text-center text-lg">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(stock, q + 1))}
            disabled={qty >= stock}
            className="p-4 disabled:opacity-40"
            aria-label="Increase quantity"
          >
            <FiPlus />
          </button>
        </div>
        <span className="text-gray-500">{stock} available</span>
      </div>

      {/* Total */}
      <div className="mt-6 flex items-center justify-between rounded-xl bg-gray-50 p-5">
        <span className="text-gray-700">Total Price:</span>
        <span className="text-2xl font-bold text-green-600">
          {(current * qty).toFixed(2)} EGP
        </span>
      </div>

      {/* Buttons */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* لو AddBtn بتدعم quantity ابعتها هنا: quantity={qty} */}
        <AddBtn product={product} variant="full" />
        <button
          disabled={!inStock}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 font-semibold text-white shadow-md transition hover:bg-slate-800 disabled:opacity-50"
        >
          <FiZap /> Buy Now
        </button>
      </div>

      <div className="mt-3 flex gap-3">
        <WishlistBtn
          productId={product._id}
          showText
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border-2 transition hover:border-green-600 hover:text-green-600"
        />
        <button
          onClick={share}
          aria-label="Share"
          className="flex h-12 w-12 items-center justify-center rounded-xl border-2 transition hover:border-green-600 hover:text-green-600"
        >
          <FiShare2 />
        </button>
      </div>

      {/* Features */}
      <div className="mt-8 grid gap-5 border-t pt-6 text-sm sm:grid-cols-3">
        {[
          { icon: FiTruck, t: "Free Delivery", s: "Orders over 500 EGP" },
          { icon: FiRefreshCw, t: "30 Days Return", s: "Money back" },
          { icon: FiShield, t: "Secure Payment", s: "100% Protected" },
        ].map(({ icon: Icon, t, s }) => (
          <div key={t} className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-50">
              <Icon className="text-green-600" size={20} />
            </span>
            <div>
              <p className="font-semibold text-slate-900">{t}</p>
              <p className="text-gray-500">{s}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
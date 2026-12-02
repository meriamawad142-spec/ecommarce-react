"use client";

import { useState } from "react";
import { FiBox, FiStar, FiTruck, FiCheck } from "react-icons/fi";

const TABS = [
  { key: "details", label: "Product Details", icon: FiBox },
  { key: "reviews", label: "Reviews", icon: FiStar },
  { key: "shipping", label: "Shipping & Returns", icon: FiTruck },
] as const;

export default function ProductTabs({ product }: { product: any }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("details");

  const info = [
    ["Category", product.category?.name],
    ["Subcategory", product.subcategory?.[0]?.name],
    ["Brand", product.brand?.name],
    ["Items Sold", product.sold != null ? `${product.sold}+ sold` : undefined],
  ].filter(([, v]) => v);

  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      {/* Tab bar */}
      <div className="flex overflow-x-auto border-b" role="tablist">
        {TABS.map(({ key, label, icon: Icon }) => {
          const active = tab === key;
          return (
            <button
              key={key}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(key)}
              className={`flex shrink-0 items-center gap-2 border-b-2 px-8 py-5 text-lg transition ${
                active
                  ? "border-green-600 bg-green-50/50 text-green-600"
                  : "border-transparent text-gray-600 hover:text-green-600"
              }`}
            >
              <Icon />
              {label}
              {key === "reviews" && ` (${product.ratingsQuantity ?? 0})`}
            </button>
          );
        })}
      </div>

      <div className="p-8">
        {tab === "details" && (
          <>
            <h3 className="text-2xl font-bold text-slate-900">About this Product</h3>
            <p className="mt-4 text-lg text-gray-600">{product.description}</p>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl bg-gray-50 p-6">
                <h4 className="mb-4 text-lg font-semibold">Product Information</h4>
                <dl className="space-y-3">
                  {info.map(([k, v]) => (
                    <div key={k as string} className="flex justify-between">
                      <dt className="text-gray-500">{k}</dt>
                      <dd className="font-medium text-slate-900">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-xl bg-gray-50 p-6">
                <h4 className="mb-4 text-lg font-semibold">Key Features</h4>
                <ul className="space-y-3">
                  {[
                    "Premium Quality Product",
                    "100% Authentic Guarantee",
                    "Fast & Secure Packaging",
                    "Quality Tested",
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-gray-700">
                      <FiCheck className="text-green-600" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}

        {tab === "reviews" && (
          <div className="flex items-center gap-6">
            <p className="text-5xl font-bold text-slate-900">{product.ratingsAverage}</p>
            <div>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <FiStar
                    key={s}
                    size={22}
                    className={`text-yellow-400 ${s <= Math.round(product.ratingsAverage) ? "fill-yellow-400" : ""}`}
                  />
                ))}
              </div>
              <p className="mt-1 text-gray-500">Based on {product.ratingsQuantity} reviews</p>
            </div>
          </div>
        )}

        {tab === "shipping" && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-gray-50 p-6">
              <h4 className="mb-3 text-lg font-semibold">Shipping</h4>
              <ul className="space-y-2 text-gray-600">
                <li>Free delivery on orders over 500 EGP</li>
                <li>Delivery within 2–5 business days</li>
              </ul>
            </div>
            <div className="rounded-xl bg-gray-50 p-6">
              <h4 className="mb-3 text-lg font-semibold">Returns</h4>
              <ul className="space-y-2 text-gray-600">
                <li>30 days return policy</li>
                <li>Money back guarantee</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
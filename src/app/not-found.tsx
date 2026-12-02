"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Home, ShoppingCart } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-slate-50 px-4 py-16">
      {/* عناصر الخلفية الخفيفة */}
      <span className="absolute left-24 top-12 text-5xl opacity-20">🍎</span>
      <span className="absolute right-24 top-28 text-4xl opacity-20">🥕</span>
      <span className="absolute left-48 top-1/2 text-3xl opacity-20">🍏</span>
      <span className="absolute right-20 top-2/3 text-4xl opacity-20">🥕</span>

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* الكارت + بادج 404 */}
        <div className="relative">
          <div className="flex h-64 w-72 items-center justify-center rounded-3xl bg-white shadow-xl shadow-green-100">
            <ShoppingCart className="h-24 w-24 text-green-300" strokeWidth={2.5} />
          </div>
          <div className="absolute -right-10 -top-6 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-green-600 text-3xl font-extrabold text-white shadow-lg ring-8 ring-white">
            404
          </div>
        </div>

        {/* النقط */}
        <div className="mt-8 flex items-center gap-4">
          <span className="h-3 w-3 rounded-full bg-green-400" />
          <span className="h-3 w-6 rounded-b-full border-b-2 border-green-500" />
          <span className="h-3 w-3 rounded-full bg-green-400" />
        </div>

        {/* النص */}
        <h1 className="mt-10 text-5xl font-extrabold text-slate-900 md:text-6xl">
          Oops! Nothing Here
        </h1>
        <p className="mt-6 max-w-xl text-xl text-slate-500">
          Looks like this page went out of stock! Don&apos;t worry, there&apos;s
          plenty more fresh content to explore.
        </p>

        {/* الأزرار */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl bg-green-600 px-8 py-4 text-lg font-bold text-white shadow-md transition hover:bg-green-700"
          >
            <Home className="h-5 w-5" />
            Go to Homepage
          </Link>

         <button
  onClick={() => router.back()}
  className="flex items-center gap-3 cursor-pointer rounded-xl border border-slate-200 bg-white px-8 py-4 text-lg font-bold text-slate-900 shadow-sm transition hover:bg-slate-50"
>
  <ArrowLeft className="h-5 w-5" />
  Go Back
</button>
        </div>
      </div>
    </main>
  );
}
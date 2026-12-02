
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaHeart, FaShoppingCart, FaTrash } from "react-icons/fa";
import { FiArrowLeft, FiCheck } from "react-icons/fi";

import { getWishlist } from "@/actions/wishlist.action";
import { getLoggedUserCart } from "@/actions/cart.action";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { ProductType } from "@/api/types/product.type";
import AddBtn from "../_components/AddBtn/AddBTn";

export default function WishlistPage() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [removingProductId, setRemovingProductId] =
    useState<string | null>(null);
  const [cartIds, setCartIds] = useState<Set<string>>(new Set());

  const { count, removeProduct } = useWishlist();
  const { count: cartCount, guestCart } = useCart();

  // Get wishlist products
  async function getUserWishlist() {
    try {
      setLoading(true);

      const res = await getWishlist();

      if (res.status === "success") {
        setProducts(res.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  // Get products that are already in the cart
  async function getCartIds() {
    try {
      const res = await getLoggedUserCart();

      if (res.status === "success") {
        setCartIds(
          new Set(
            (res.data?.products ?? []).map(
              (item: { product: { _id: string } }) => item.product._id
            )
          )
        );

        return;
      }
    } catch (error) {
      console.log(error);
    }

    // Guest fallback
    setCartIds(new Set(guestCart.map((item) => item.product._id)));
  }

  // Remove product from wishlist
  async function handleRemoveProduct(productId: string) {
    try {
      setRemovingProductId(productId);

      await removeProduct(productId);

      setProducts((prev) =>
        prev.filter((product) => product._id !== productId)
      );
    } catch (error) {
      console.log(error);
    } finally {
      setRemovingProductId(null);
    }
  }

  useEffect(() => {
    getUserWishlist();
  }, []);

  // Update cart IDs when cart changes
  useEffect(() => {
    getCartIds();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartCount]);

  // Status pill
  function StatusPill({ product }: { product: ProductType }) {
    if (cartIds.has(product._id)) {
      return (
        <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-1.5 text-sm font-medium text-green-700">
          <FaShoppingCart className="text-xs" />
          In Cart
        </span>
      );
    }

    const inStock = product.quantity > 0;

    return (
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${
          inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            inStock ? "bg-green-500" : "bg-red-500"
          }`}
        />
        {inStock ? "In Stock" : "Out of Stock"}
      </span>
    );
  }

  // Cart action: View Cart / Add to Cart
  function CartAction({
    product,
    fullWidth,
  }: {
    product: ProductType;
    fullWidth?: boolean;
  }) {
    if (cartIds.has(product._id)) {
      return (
        <Link
          href="/cart"
          className={`flex h-[60px] items-center justify-center gap-3 rounded-xl bg-gray-100 px-7 text-lg font-medium text-gray-700 transition hover:bg-gray-200 ${
            fullWidth ? "flex-1" : ""
          }`}
        >
          <FiCheck className="text-xl text-green-600" />
          View Cart
        </Link>
      );
    }

    return (
      <AddBtn
        product={product}
        variant="full"
        className={`!h-[60px] gap-3 rounded-xl !bg-green-600 px-6 text-lg font-semibold text-white shadow-sm hover:!bg-green-700 ${
          fullWidth ? "!w-full flex-1" : "!w-auto"
        }`}
      />
    );
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-100 bg-white">
        <div className="container mx-auto max-w-7xl px-4 py-8">
          <nav className="mb-6 flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-green-600">
              Home
            </Link>

            <span>/</span>

            <span className="font-medium text-gray-800">
              Wishlist
            </span>
          </nav>

          <div className="flex items-center gap-5">
            <div className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-red-50">
              <FaHeart className="text-3xl text-red-500" />
            </div>

            <div>
              <h1 className="text-4xl font-bold leading-tight text-gray-900">
                My Wishlist
              </h1>

              <p className="text-gray-500">
                {count} {count === 1 ? "item" : "items"} saved
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-slate-50/60">
        <div className="container mx-auto max-w-7xl px-4 py-8 md:py-12">
          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-green-500 border-t-transparent" />
            </div>
          ) : products.length > 0 ? (
            <>
              {/* Desktop */}
              <div className="hidden overflow-hidden rounded-3xl border border-gray-100 bg-white md:block">
                {/* Table Header */}
                <div className="grid grid-cols-[1fr_160px_160px_300px] items-center border-b border-gray-100 bg-slate-50 px-9 py-6 text-gray-500 lg:grid-cols-[1fr_200px_200px_300px]">
                  <span>Product</span>
                  <span className="text-center">Price</span>
                  <span className="text-center">Status</span>
                  <span className="text-center">Actions</span>
                </div>

                {/* Products */}
                {products.map((product) => (
                  <div
                    key={product._id}
                    className="relative grid grid-cols-[1fr_160px_160px_300px] items-center border-b border-gray-100 px-9 py-7 last:border-0 lg:grid-cols-[1fr_200px_200px_300px]"
                  >
                    {/* Product Info */}
                    <div className="flex items-center gap-6">
                      <div className="flex h-[120px] w-[120px] shrink-0 items-center justify-center rounded-2xl bg-gray-50 p-3 ring-1 ring-gray-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.imageCover}
                          alt={product.title}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div>
                        <h2 className="text-xl font-medium text-gray-900">
                          {product.title}
                        </h2>

                        <p className="mt-2 text-lg text-gray-400">
                          {product.category?.name}
                        </p>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-center">
                      <p className="text-xl font-bold text-gray-900">
                        {product.priceAfterDiscount ?? product.price} EGP
                      </p>

                      {product.priceAfterDiscount && (
                        <p className="text-gray-400 line-through">
                          {product.price} EGP
                        </p>
                      )}
                    </div>

                    {/* Status */}
                    <div className="flex justify-center">
                      <StatusPill product={product} />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-center gap-3">
                      <CartAction product={product} />

                      <button
                        aria-label="Remove from wishlist"
                        disabled={removingProductId !== null}
                        onClick={() => handleRemoveProduct(product._id)}
                        className="flex h-[60px] w-[60px] items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed"
                      >
                        <FaTrash />
                      </button>
                    </div>

                    {/* Loading Overlay */}
                    {removingProductId === product._id && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/50 backdrop-blur-[3px]">
                        <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-lg">
                          <div className="h-6 w-6 animate-spin rounded-full border-[3px] border-red-500 border-t-transparent" />

                          <span className="text-lg font-medium text-gray-500">
                            Removing...
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Mobile */}
              <div className="space-y-4 md:hidden">
                {products.map((product) => (
                  <div
                    key={product._id}
                    className="relative rounded-3xl border border-gray-100 bg-white p-6"
                  >
                    {/* Product */}
                    <div className="flex items-center gap-5">
                      <div className="flex h-[120px] w-[120px] shrink-0 items-center justify-center rounded-2xl bg-gray-50 p-3 ring-1 ring-gray-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.imageCover}
                          alt={product.title}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="min-w-0">
                        <h2 className="text-lg font-medium text-gray-900">
                          {product.title}
                        </h2>

                        <p className="mt-1 text-gray-400">
                          {product.category?.name}
                        </p>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="mt-6 flex items-start gap-3">
                      <span className="pt-1 text-gray-500">
                        Price:
                      </span>

                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">
                          {product.priceAfterDiscount ?? product.price} EGP
                        </p>

                        {product.priceAfterDiscount && (
                          <p className="text-gray-400 line-through">
                            {product.price} EGP
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Status */}
                    <div className="mt-4 flex items-center gap-3">
                      <span className="text-gray-500">
                        Status:
                      </span>

                      <StatusPill product={product} />
                    </div>

                    {/* Actions */}
                    <div className="mt-5 flex items-center gap-3">
                      <CartAction product={product} fullWidth />

                      <button
                        aria-label="Remove from wishlist"
                        disabled={removingProductId !== null}
                        onClick={() => handleRemoveProduct(product._id)}
                        className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed"
                      >
                        <FaTrash />
                      </button>
                    </div>

                    {/* Loading Overlay */}
                    {removingProductId === product._id && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center rounded-3xl bg-white/50 backdrop-blur-[3px]">
                        <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-lg">
                          <div className="h-6 w-6 animate-spin rounded-full border-[3px] border-red-500 border-t-transparent" />

                          <span className="text-lg font-medium text-gray-500">
                            Removing...
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* Empty Wishlist */
            <div className="mx-auto flex max-w-2xl flex-col items-center py-16 text-center">
              <div className="flex h-48 w-48 items-center justify-center rounded-full bg-gray-100">
                <FaHeart className="text-6xl text-gray-300" />
              </div>

              <h2 className="mt-12 text-3xl font-bold text-gray-900">
                Your Wishlist is Empty
              </h2>

              <p className="mt-4 text-lg text-gray-500">
                You haven&apos;t saved any products yet.
                Start exploring our products!
              </p>

              <Link
                href="/products"
                className="mt-10 inline-flex items-center gap-3 rounded-xl bg-green-600 px-12 py-4 text-lg font-semibold text-white shadow-sm transition hover:bg-green-700"
              >
                Start Shopping
              </Link>
            </div>
          )}

          <Link
            href="/products"
            className="mt-8 inline-flex items-center gap-2 text-gray-500 transition hover:text-green-600 md:mt-10"
          >
            <FiArrowLeft />
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}

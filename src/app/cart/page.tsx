"use client";

import {
  getLoggedUserCart,
  updateProductQuantity,
  removeCartItem,
  clearCart,
} from "@/actions/cart.action";

import type { CartType } from "@/api/types/product.type";
import Link from "next/link";
import { useEffect, useState } from "react";

import {
  FaShieldAlt,
  FaShoppingBag,
  FaShoppingCart,
  FaTag,
  FaTrash,
  FaTruck,
  FaUser,
  FaLock,
  FaBoxOpen,
} from "react-icons/fa";

import {
  FiMinus,
  FiPlus,
  FiArrowLeft,
  FiCheck,
  FiArrowRight,
} from "react-icons/fi";

import ClearCartModal from "../_components/ClearCartModal/ClearCartModal";
import { useSession } from "next-auth/react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const [disabledUpdate, setdisabledUpdate] = useState(false);
  const [removeDisabled, setremoveDisabled] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const { status: sessionStatus } = useSession();
  const isLoggedIn = sessionStatus === "authenticated";
const [isCartLoading, setIsCartLoading] = useState(true);
  const [productDetails, setProductDetails] = useState<CartType | null>(null);

  const { count, setCount, guestCart, setGuestCart } = useCart();
  const cartProducts = isLoggedIn
    ? (productDetails?.products ?? []).map((item) => ({
        product: item.product,
        count: item.count,
        price: item.price,
      }))
    : guestCart.map((item) => ({
        product: item.product,
        count: item.count,
        price: item.product.price,
      }));
  const totalPrice = isLoggedIn
    ? (productDetails?.totalCartPrice ?? 0)
    : cartProducts.reduce((total, item) => total + item.price * item.count, 0);
  const FREE_SHIPPING_MIN = 500;
  const isFreeShipping = totalPrice >= FREE_SHIPPING_MIN;
  const [updatingProductId, setUpdatingProductId] = useState<string | null>(
    null,
  );
  const [modal, setModal] = useState<{
    type: "delete" | "clear";
    productId?: string;
    productName?: string;
    productCount?: number;
  } | null>(null);
  // Get cart products details
async function getUserCart() {
  try {
    const res = await getLoggedUserCart();

    if (res.status === "success") {
      setProductDetails(res.data);
    }
  } catch (error) {
    console.log(error);
  } finally {
    setIsCartLoading(false);
  }
}

  // Update product quantity
 async function updateProduct(
  productId: string,
  newQuantity: number,
  sign: string,
) {
  // ===== Guest: عدّلي localStorage state مباشرة =====
  if (!isLoggedIn) {
    if (newQuantity < 1) return;
    setGuestCart((prev) =>
      prev.map((item) =>
        item.product._id === productId
          ? { ...item, count: newQuantity }
          : item,
      ),
    );
    return;
  }

  // ===== Logged in: API =====
  setUpdatingProductId(productId);
  setdisabledUpdate(true);
  setUpdateLoading(true);

  try {
    const res = await updateProductQuantity(productId, newQuantity);

    if (res.status === "success") {
      setProductDetails(res.data);
      setCount((prev) => (sign === "+" ? prev + 1 : prev - 1));
    } else {
      console.log("error");
    }
  } catch (error) {
    console.log(error);
  } finally {
    setUpdatingProductId(null);
    setdisabledUpdate(false);
    setUpdateLoading(false);
  }
}

  // Remove product
async function removeProduct(productId: string, productCount: number) {
  if (!isLoggedIn) {
    setGuestCart((prev) => prev.filter((i) => i.product._id !== productId));
    setModal(null);
    return;
  }

  setremoveDisabled(true);
  const res = await removeCartItem(productId);

  if (res.status === "success") {
    setProductDetails(res.data);
    setCount((prev) => prev - productCount);
    setModal(null);
  }
  setremoveDisabled(false);
}

async function clearAll() {
  if (!isLoggedIn) {
    setGuestCart([]);
    return;
  }

  const res = await clearCart();
  if (res.message === "success" || res.status === "success") {
    setProductDetails(res.data);
    setCount(0);
  }
}
useEffect(() => {
  if (sessionStatus === "loading") return;

  if (sessionStatus === "authenticated") {
    getUserCart();
  } else {
    // guest: الداتا جاية من localStorage
    setIsCartLoading(false);
  }
}, [sessionStatus]);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="container mx-auto max-w-7xl px-4 py-6">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-green-600">
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-gray-800">Shopping Cart</span>
        </nav>

        {/* Title */}
        <div className="mb-8">
          <div className="flex items-center gap-4">
            <div className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-green-600 text-white shadow-sm">
              <FaShoppingCart className="text-3xl" />
            </div>

            <h1 className="text-4xl font-bold text-gray-900">Shopping Cart</h1>
          </div>

          <p className="mt-3 text-gray-500">
            You have{" "}
            <span className="font-semibold text-green-600">
              {count} {count === 1 ? "item" : "items"}
            </span>{" "}
            in your cart
          </p>
        </div>
{isCartLoading ? (
  <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
    {/* Products Skeleton */}
    <section className="space-y-4">
      {[1, 2].map((item) => (
        <div
          key={item}
          className="flex flex-col gap-6 rounded-3xl bg-white p-8 shadow-sm sm:flex-row animate-pulse"
        >
          <div className="h-40 w-40 rounded-2xl bg-gray-200" />

          <div className="flex flex-1 flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="h-6 w-3/4 rounded bg-gray-200" />
              <div className="h-4 w-1/3 rounded bg-gray-200" />
              <div className="h-5 w-1/4 rounded bg-gray-200" />
            </div>

            <div className="flex justify-between">
              <div className="h-10 w-28 rounded-lg bg-gray-200" />
              <div className="h-8 w-24 rounded bg-gray-200" />
            </div>
          </div>
        </div>
      ))}
    </section>

    {/* Order Summary Skeleton */}
    <aside className="h-fit overflow-hidden rounded-3xl bg-white shadow-sm animate-pulse">
      <div className="h-24 bg-gray-200" />

      <div className="space-y-6 p-7">
        <div className="h-5 w-full rounded bg-gray-200" />
        <div className="h-5 w-3/4 rounded bg-gray-200" />
        <div className="h-px bg-gray-200" />
        <div className="h-8 w-full rounded bg-gray-200" />
        <div className="h-14 w-full rounded-xl bg-gray-200" />
      </div>
    </aside>
  </div>
) : cartProducts.length > 0 ? (
          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            {/* Items */}
            <section className="space-y-4">
              {cartProducts.map((product) => (
                <div
                  key={product.product._id}
                  className="relative flex flex-col gap-6 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100 sm:flex-row"
                >
                  {/* Image + stock pill */}
                  <div className="relative shrink-0 self-start">
                    <div className="flex h-40 w-40 items-center justify-center rounded-2xl bg-gradient-to-br from-white to-gray-50 p-3 ring-1 ring-gray-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.product.imageCover}
                        alt={product.product.title}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <span className="absolute -bottom-3 -right-2 flex items-center gap-1 rounded-full bg-green-500 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                      <FiCheck />
                      In Stock
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex flex-1 flex-col justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        {product.product.title}
                      </h2>

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="inline-block rounded-full bg-green-50 px-3 py-1 text-sm text-green-700">
                          {product.product.category?.name}
                        </span>

                        <span className="text-gray-300">·</span>

                        <span className="text-sm text-gray-500">
                          SKU: {product.product._id.slice(-6).toUpperCase()}
                        </span>
                      </div>

                      <p className="mt-3 flex items-baseline gap-2">
                        <span className="text-xl font-bold text-green-600">
                          {product.price} EGP
                        </span>
                        <span className="text-sm text-gray-400">per unit</span>
                      </p>
                    </div>

                    <div className="flex items-end justify-between gap-4">
                      {/* Quantity */}
                      <div className="flex items-center gap-1 rounded-xl bg-gray-50 p-1 ring-1 ring-gray-200">
                        <button
                          aria-label="Decrease quantity"
                          disabled={disabledUpdate}
                          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-white text-gray-500 shadow-sm ring-1 ring-gray-100 transition hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                          onClick={() =>
                            updateProduct(
                              product.product._id,
                              product.count - 1,
                              "-",
                            )
                          }
                        >
                          <FiMinus />
                        </button>

                        <span className="w-10 text-center font-semibold text-gray-900">
                          {product.count}
                        </span>

                        <button
                          aria-label="Increase quantity"
                          disabled={disabledUpdate}
                          className="flex cursor-pointer h-10 w-10 items-center justify-center rounded-lg bg-green-600 text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                          onClick={() =>
                            updateProduct(
                              product.product._id,
                              product.count + 1,
                              "+",
                            )
                          }
                        >
                          <FiPlus />
                        </button>
                      </div>

                      {/* Total + Delete */}
                      <div className="flex items-end gap-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-400">Total</p>

                          <p className="text-2xl font-bold text-gray-900">
                            {product.price * product.count}{" "}
                            <span className="text-base font-normal text-gray-400">
                              EGP
                            </span>
                          </p>
                        </div>

                        <button
                          aria-label="Remove item"
                          disabled={removeDisabled}
                          onClick={() =>
                            setModal({
                              type: "delete",
                              productId: product.product._id,
                              productName: product.product.title,
                              productCount: product.count,
                            })
                          }
                          className="flex h-12 cursor-pointer w-12 items-center justify-center rounded-xl bg-red-50 text-red-500 ring-1 ring-red-100 transition hover:bg-red-100"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </div>
                  {updateLoading &&
                    updatingProductId === product.product._id && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center rounded-3xl bg-white/50 backdrop-blur-[3px]">
                        <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-lg">
                          <div className="h-6 w-6 animate-spin rounded-full border-[3px] border-green-500 border-t-transparent" />

                          <span className="text-lg font-medium text-gray-500">
                            Updating...
                          </span>
                        </div>
                      </div>
                    )}
                </div>
              ))}

              {/* Footer actions */}
              <div className="mt-8 flex items-center justify-between border-t border-gray-200 pt-6">
                <Link
                  href="/"
                  className="flex items-center gap-2 font-medium text-green-600 hover:text-green-700"
                >
                  <FiArrowLeft />
                  Continue Shopping
                </Link>

                <button
                  onClick={() => setModal({ type: "clear" })}
                  className="flex items-center gap-2 text-red-500 transition hover:text-red-600"
                >
                  <FaTrash className="text-sm" />
                  Clear all items
                </button>
              </div>
            </section>

            {/* Order Summary */}
            <aside className="h-fit overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 lg:sticky lg:top-24">
              {isLoggedIn ? (
                <>
                  <div className="bg-gradient-to-r from-green-600 to-green-700 px-7 py-6 text-white">
                    <h2 className="flex items-center gap-3 text-xl font-bold">
                      <FaShoppingBag />
                      Order Summary
                    </h2>

                    <p className="mt-1 text-sm text-green-50">
                      {count} {count === 1 ? "item" : "items"} in your cart
                    </p>
                  </div>

                  <div className="p-7">
                    {isFreeShipping && (
                      <div className="flex items-center gap-4 rounded-2xl bg-green-50 p-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                          <FaTruck />
                        </div>

                        <div>
                          <p className="font-bold text-green-700">
                            Free Shipping!
                          </p>
                          <p className="text-sm text-green-600">
                            You qualify for free delivery
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="mt-6 flex items-center justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-medium text-gray-900">
                        {totalPrice.toLocaleString()} EGP
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-gray-600">
                      <span>Shipping</span>
                      <span className="font-semibold text-green-600">
                        {isFreeShipping ? "FREE" : "Calculated at checkout"}
                      </span>
                    </div>

                    <div className="my-5 border-t border-dashed border-gray-200" />

                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900">Total</span>

                      <span className="text-3xl font-bold text-gray-900">
                        {totalPrice.toLocaleString()}{" "}
                        <span className="text-sm font-normal text-gray-400">
                          EGP
                        </span>
                      </span>
                    </div>

                    <button
                      type="button"
                      className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 py-3 text-gray-600 transition hover:border-green-500 hover:text-green-600"
                    >
                      <FaTag />
                      Apply Promo Code
                    </button>

                    <Link
                      href="/checkout"
                      className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-green-600 to-green-700 py-4 text-lg font-semibold text-white shadow-lg shadow-green-600/30 transition hover:from-green-700 hover:to-green-800"
                    >
                      <FaLock className="text-base" />
                      Secure Checkout
                    </Link>

                    <div className="mt-5 flex items-center justify-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-2">
                        <FaShieldAlt className="text-green-500" />
                        Secure Payment
                      </span>

                      <span className="h-5 w-px bg-gray-200" />

                      <span className="flex items-center gap-2">
                        <FaTruck className="text-blue-500" />
                        Fast Delivery
                      </span>
                    </div>

                    <Link
                      href="/"
                      className="mt-8 flex items-center justify-center gap-2 font-medium text-green-600 hover:text-green-700"
                    >
                      <FiArrowLeft />
                      Continue Shopping
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-slate-900 px-7 py-6">
                    <h2 className="text-xl font-bold text-white">
                      Order Summary
                    </h2>
                  </div>

                  <div className="p-7">
                    <div className="flex items-center justify-between text-gray-600">
                      <span>
                        Subtotal ({count} {count === 1 ? "item" : "items"})
                      </span>

                      <span className="font-medium text-gray-800">
                        {totalPrice.toLocaleString()} EGP
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-gray-600">
                      <span>Shipping</span>
                      <span className="font-medium text-green-600">
                        Calculated at checkout
                      </span>
                    </div>

                    <div className="my-5 border-t border-gray-100" />

                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">
                        Estimated Total
                      </span>

                      <span className="text-xl font-bold text-green-600">
                        {totalPrice.toLocaleString()} EGP
                      </span>
                    </div>

                    <Link
                      href="/login"
                      className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-4 text-lg font-semibold text-white shadow-sm transition hover:bg-green-700"
                    >
                      <FaUser className="text-base" />
                      Login to Checkout
                    </Link>

                    <p className="mt-4 text-center text-sm text-gray-500">
                      Don&apos;t have an account?{" "}
                      <Link
                        href="/register"
                        className="font-medium text-green-600 hover:underline"
                      >
                        Sign up
                      </Link>
                    </p>

                    <div className="my-5 border-t border-gray-100" />

                    <ul className="flex flex-col gap-2 text-sm text-gray-500">
                      <li className="flex items-center gap-2">
                        <FiCheck className="text-gray-400" />
                        Your cart items will be saved
                      </li>

                      <li className="flex items-center gap-2">
                        <FiCheck className="text-gray-400" />
                        Track your orders easily
                      </li>

                      <li className="flex items-center gap-2">
                        <FiCheck className="text-gray-400" />
                        Access exclusive member deals
                      </li>
                    </ul>
                  </div>
                </>
              )}
            </aside>
          </div>
        ) : (
          <div className="mx-auto flex max-w-2xl flex-col items-center py-16 text-center">
            <div className="flex h-48 w-48 items-center justify-center rounded-full bg-gray-100 shadow-[0_20px_30px_-15px_rgba(0,0,0,0.08)]">
              <FaBoxOpen className="text-6xl text-gray-300" />
            </div>

            <h2 className="mt-12 text-3xl font-bold text-gray-900">
              Your cart is empty
            </h2>

            <p className="mt-4 text-lg text-gray-500">
              Looks like you haven&apos;t added anything to your cart yet.
              <br />
              Start exploring our products!
            </p>

            <Link
              href="/"
              className="mt-10 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-green-600 to-green-700 px-12 py-4 text-lg font-semibold text-white shadow-lg shadow-green-600/30 transition hover:from-green-700 hover:to-green-800"
            >
              Start Shopping
              <FiArrowRight />
            </Link>

            <div className="mt-14 w-full border-t border-gray-100 pt-12">
              <p className="text-gray-400">Popular Categories</p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {["Electronics", "Fashion", "Home", "Beauty"].map((name) => (
                  <Link
                    key={name}
                    href="/categories"
                    className="rounded-full bg-gray-50 px-6 py-3 text-gray-700 transition hover:bg-green-50 hover:text-green-700"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      
      </div>

      {/* Confirmation Modal */}
      {modal && (
        <ClearCartModal
          title={modal.type === "delete" ? "Remove Item?" : "Clear Your Cart?"}
          message={
            modal.type === "delete" ? (
              <>
                Remove <strong>{modal.productName}</strong> from your cart?
              </>
            ) : (
              "All items will be removed from your cart. This action cannot be undone."
            )
          }
          icon={
            modal.type === "delete" ? (
              <FaTrash size={36} />
            ) : (
              <FaShoppingCart size={42} />
            )
          }
          confirmText={modal.type === "delete" ? "Remove" : "Yes, Clear All"}
          onCancel={() => setModal(null)}
          onConfirm={async () => {
            if (
              modal.type === "delete" &&
              modal.productId &&
              modal.productCount !== undefined
            ) {
              await removeProduct(modal.productId, modal.productCount);
            }

            if (modal.type === "clear") {
              await clearAll();
              setModal(null);
            }
          }}
        />
      )}
    </main>
  );
}
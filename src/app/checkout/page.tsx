"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  FaReceipt,
  FaHome,
  FaShoppingBag,
  FaInfo,
  FaBuilding,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaMoneyBillWave,
  FaCreditCard,
  FaCheck,
  FaShieldAlt,
  FaTruck,
  FaBox,
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
} from "react-icons/fa";
import { FiArrowLeft } from "react-icons/fi";

import { getLoggedUserCart } from "@/actions/cart.action";
import {
  createCashOrder,
  createCheckoutSession,
} from "@/actions/orders.action";
import { useCart } from "@/context/CartContext";
import type { CartType } from "@/api/types/product.type";

const FREE_SHIPPING_MIN = 500;
const PHONE_REGEX = /^01[0125][0-9]{8}$/;

type Method = "cash" | "online";

export default function CheckoutPage() {
  const router = useRouter();
  const { status } = useSession();
  const { setCount } = useCart();

  const [cart, setCart] = useState<CartType | null>(null);
  const [loading, setLoading] = useState(true);

  const [city, setCity] = useState("");
  const [details, setDetails] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState<Method>("cash");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");

    if (status === "authenticated") {
      (async () => {
        try {
          const res = await getLoggedUserCart();
          if (res.status === "success") setCart(res.data);
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [status, router]);

  const items = cart?.products ?? [];
  const total = cart?.totalCartPrice ?? 0;
  const itemsCount = items.reduce((sum, i) => sum + i.count, 0);
  const isFree = total >= FREE_SHIPPING_MIN;

  function validate() {
    const e: Record<string, string> = {};
    if (city.trim().length < 2) e.city = "Please enter your city";
    if (details.trim().length < 5) e.details = "Please enter your full address";
    if (!PHONE_REGEX.test(phone.trim()))
      e.phone = "Enter a valid Egyptian phone number (01xxxxxxxxx)";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function placeOrder() {
    setServerError("");
    if (!cart || !validate()) return;

    const shippingAddress = {
      city: city.trim(),
      details: details.trim(),
      phone: phone.trim(),
    };

    setSubmitting(true);
    try {
      if (method === "cash") {
        const res = await createCashOrder(cart._id, shippingAddress);

        if (res.status === "success") {
          setCount(0);
          router.push("/allorders");
        } else {
          setServerError(res.message ?? "Something went wrong, try again");
        }
      } else {
        const res = await createCheckoutSession(
          cart._id,
          shippingAddress,
          window.location.origin
        );

        if (res.status === "success" && res.session?.url) {
          window.location.href = res.session.url;
        } else {
          setServerError(res.message ?? "Could not start online payment");
        }
      }
    } catch (error) {
      console.log(error);
      setServerError("Something went wrong, try again");
    } finally {
      setSubmitting(false);
    }
  }

  const inputWrap = (hasError: boolean) =>
    `flex rounded-2xl border-2 bg-white px-3 transition focus-within:border-green-500 ${
      hasError ? "border-red-300" : "border-gray-200"
    }`;

  const iconBox =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500";

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-green-500 border-t-transparent" />
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Your cart is empty</h1>
        <Link
          href="/"
          className="rounded-xl bg-green-600 px-8 py-3 font-semibold text-white hover:bg-green-700"
        >
          Start Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="container mx-auto max-w-7xl px-4 py-6">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-green-600">Home</Link>
          <span>/</span>
          <Link href="/cart" className="hover:text-green-600">Cart</Link>
          <span>/</span>
          <span className="font-medium text-gray-800">Checkout</span>
        </nav>

        {/* Title */}
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-4">
              <div className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-green-600 text-white shadow-sm">
                <FaReceipt className="text-3xl" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900">
                Complete Your Order
              </h1>
            </div>
            <p className="mt-3 text-gray-500">
              Review your items and complete your purchase
            </p>
          </div>

          <Link
            href="/cart"
            className="mt-8 hidden items-center gap-2 font-medium text-green-600 hover:text-green-700 sm:flex"
          >
            <FiArrowLeft />
            Back to Cart
          </Link>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">
          {/* LEFT */}
          <section className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100">
            <div className="bg-gradient-to-r from-green-600 to-green-700 px-9 py-6 text-white">
              <h2 className="flex items-center gap-3 text-xl font-bold">
                <FaHome />
                Shipping Address
              </h2>
              <p className="mt-1 text-green-50">Where should we deliver your order?</p>
            </div>

            <div className="space-y-6 p-9">
              {/* Info */}
              <div className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm text-blue-600">
                  <FaInfo />
                </div>
                <div>
                  <p className="font-medium text-blue-900">Delivery Information</p>
                  <p className="text-sm text-blue-600">
                    Please ensure your address is accurate for smooth delivery
                  </p>
                </div>
              </div>

              {/* City */}
              <div>
                <label className="mb-2 block font-semibold text-gray-800">
                  City <span className="text-red-500">*</span>
                </label>
                <div className={`items-center gap-3 py-2 ${inputWrap(!!errors.city)}`}>
                  <span className={iconBox}><FaBuilding /></span>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Cairo, Alexandria, Giza"
                    className="h-10 w-full bg-transparent text-lg outline-none placeholder:text-gray-400"
                  />
                </div>
                {errors.city && <p className="mt-1 text-sm text-red-500">{errors.city}</p>}
              </div>

              {/* Address */}
              <div>
                <label className="mb-2 block font-semibold text-gray-800">
                  Street Address <span className="text-red-500">*</span>
                </label>
                <div className={`items-start gap-3 py-3 ${inputWrap(!!errors.details)}`}>
                  <span className={iconBox}><FaMapMarkerAlt /></span>
                  <textarea
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    rows={3}
                    placeholder="Street name, building number, floor, apartment..."
                    className="w-full resize-none bg-transparent pt-1.5 text-lg outline-none placeholder:text-gray-400"
                  />
                </div>
                {errors.details && <p className="mt-1 text-sm text-red-500">{errors.details}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block font-semibold text-gray-800">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className={`items-center gap-3 py-2 ${inputWrap(!!errors.phone)}`}>
                  <span className={iconBox}><FaPhoneAlt /></span>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    inputMode="tel"
                    maxLength={11}
                    placeholder="01xxxxxxxxx"
                    className="h-10 w-full bg-transparent text-lg outline-none placeholder:text-gray-400"
                  />
                  <span className="hidden shrink-0 text-sm text-gray-400 sm:block">
                    Egyptian numbers only
                  </span>
                </div>
                {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
              </div>

              {/* Payment */}
              <div className="pt-4">
                <h3 className="mb-4 text-xl font-bold text-gray-900">Payment Method</h3>

                <div className="space-y-4">
                  {/* Cash */}
                  <button
                    type="button"
                    onClick={() => setMethod("cash")}
                    className={`flex w-full items-center gap-5 rounded-2xl border-2 p-4 text-left transition ${
                      method === "cash"
                        ? "border-green-500 bg-green-50 shadow-sm"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <span
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl ${
                        method === "cash" ? "bg-green-600 text-white shadow-md" : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <FaMoneyBillWave />
                    </span>
                    <span className="flex-1">
                      <span className={`block text-xl font-bold ${method === "cash" ? "text-green-700" : "text-gray-900"}`}>
                        Cash on Delivery
                      </span>
                      <span className="text-gray-500">Pay when your order arrives at your doorstep</span>
                    </span>
                    <Radio checked={method === "cash"} />
                  </button>

                  {/* Online */}
                  <button
                    type="button"
                    onClick={() => setMethod("online")}
                    className={`flex w-full items-center gap-5 rounded-2xl border-2 p-4 text-left transition ${
                      method === "online"
                        ? "border-green-500 bg-green-50 shadow-sm"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <span
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl ${
                        method === "online" ? "bg-green-600 text-white shadow-md" : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <FaCreditCard />
                    </span>
                    <span className="flex-1">
                      <span className={`block text-xl font-bold ${method === "online" ? "text-green-700" : "text-gray-900"}`}>
                        Pay Online
                      </span>
                      <span className="text-gray-500">Secure payment with Credit/Debit Card via Stripe</span>
                      <span className="mt-2 flex items-center gap-2 text-2xl">
                        <FaCcVisa className="text-blue-700" />
                        <FaCcMastercard className="text-orange-500" />
                        <FaCcAmex className="text-sky-600" />
                      </span>
                    </span>
                    <Radio checked={method === "online"} />
                  </button>
                </div>

                {/* Secure note */}
                <div className="mt-5 flex items-center gap-4 rounded-2xl border border-green-100 bg-green-50 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <FaShieldAlt />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Secure &amp; Encrypted</p>
                    <p className="text-sm text-green-600">
                      Your payment info is protected with 256-bit SSL encryption
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* RIGHT */}
          <aside className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 lg:sticky lg:top-24">
            <div className="bg-gradient-to-r from-green-600 to-green-700 px-7 py-6 text-white">
              <h2 className="flex items-center gap-3 text-xl font-bold">
                <FaShoppingBag />
                Order Summary
              </h2>
              <p className="mt-1 text-green-50">
                {itemsCount} {itemsCount === 1 ? "item" : "items"}
              </p>
            </div>

            <div className="p-7">
              {/* Items */}
              <div className="max-h-[340px] space-y-3 overflow-y-auto pr-2">
                {items.map((item) => (
                  <div
                    key={item.product._id}
                    className="flex items-center gap-4 rounded-2xl bg-gray-50 p-4"
                  >
                    <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-xl bg-white p-1 ring-1 ring-gray-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.product.imageCover}
                        alt={item.product.title}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-gray-900">{item.product.title}</p>
                      <p className="text-sm text-gray-500">
                        {item.count} × {item.price} EGP
                      </p>
                    </div>

                    <p className="font-bold text-gray-900">{item.price * item.count}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-gray-100 pt-5">
                <div className="flex items-center justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900">{total.toLocaleString()} EGP</span>
                </div>

                <div className="mt-3 flex items-center justify-between text-gray-600">
                  <span className="flex items-center gap-2">
                    <FaTruck className="text-gray-400" />
                    Shipping
                  </span>
                  <span className="font-semibold text-green-600">
                    {isFree ? "FREE" : "Calculated at delivery"}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-5">
                <span className="text-xl font-bold text-gray-900">Total</span>
                <span className="text-3xl font-bold text-green-600">
                  {total.toLocaleString()}{" "}
                  <span className="text-sm font-normal text-gray-400">EGP</span>
                </span>
              </div>

              {serverError && (
                <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">{serverError}</p>
              )}

              <button
                type="button"
                onClick={placeOrder}
                disabled={submitting}
                className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-green-600 to-green-700 py-4 text-lg font-semibold text-white shadow-lg shadow-green-600/30 transition hover:from-green-700 hover:to-green-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Processing...
                  </>
                ) : (
                  <>
                    <FaShoppingBag />
                    {method === "cash" ? "Place Order" : "Pay Now"}
                  </>
                )}
              </button>

              <div className="mt-5 flex items-center justify-center gap-3 border-t border-gray-100 pt-5 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <FaShieldAlt className="text-green-500" /> Secure
                </span>
                <span className="h-5 w-px bg-gray-200" />
                <span className="flex items-center gap-2">
                  <FaTruck className="text-blue-500" /> Fast Delivery
                </span>
                <span className="h-5 w-px bg-gray-200" />
                <span className="flex items-center gap-2">
                  <FaBox className="text-orange-500" /> Easy Returns
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function Radio({ checked }: { checked: boolean }) {
  return checked ? (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
      <FaCheck />
    </span>
  ) : (
    <span className="h-10 w-10 shrink-0 rounded-full border-2 border-gray-300" />
  );
}
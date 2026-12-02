"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useEffect } from "react";
import logo from "../../../assets/images/freshcart-logo.49f1b44d.svg";
import {
  FiX,
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiUserPlus,
  FiLogOut,
  FiHeadphones,
} from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const links = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
];

export default function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated";
  const { count } = useCart();
  const { count: wishlistCount } = useWishlist();

  // قفل الـ scroll بتاع الصفحة لما القايمة تفتح
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // اقفل القايمة لما الصفحة تتغير
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const iconItem =
    "flex items-center gap-4 rounded-xl px-6 py-3 text-lg text-slate-700 transition-colors hover:bg-gray-50";

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-[85%] max-w-sm flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <Link href="/" onClick={onClose}>
            <Image
                                src={logo}

              alt="FreshCart"
              width={200}
              height={40}
              className="h-9 w-auto"
            />
          </Link>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-slate-700 hover:bg-gray-200"
          >
            <FiX className="text-xl" />
          </button>
        </div>

        {/* Search */}
        <div className="border-b border-gray-100 p-5">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="relative"
          >
            <input
              type="text"
              placeholder="Search products..."
              className="w-full rounded-full border border-gray-200 bg-gray-50 py-4 pl-6 pr-16 text-base outline-none focus:border-green-500"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-2 top-1/2 flex h-10 w-12 -translate-y-1/2 items-center justify-center rounded-xl bg-green-600 text-white"
            >
              <FiSearch />
            </button>
          </form>
        </div>

        {/* Main links */}
        <nav className="flex flex-col gap-1 border-b border-gray-100 p-5">
          {links.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.label}
                href={l.href}
                onClick={onClose}
                className={`rounded-xl px-6 py-4 text-lg transition-colors ${
                  active
                    ? "bg-green-50 font-medium text-green-600"
                    : "text-slate-700 hover:bg-gray-50"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        {/* Wishlist & Cart */}
        <div className="flex flex-col gap-1 border-b border-gray-100 p-5">
          <Link href="/wishlist" onClick={onClose} className={iconItem}>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
              <FiHeart className="text-xl" />
            </span>
            <span className="flex-1">Wishlist</span>
            {wishlistCount > 0 && (
              <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-green-600 px-2 text-sm font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link href="/cart" onClick={onClose} className={iconItem}>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
              <FiShoppingCart className="text-xl" />
            </span>
            <span className="flex-1">Cart</span>
            {count > 0 && (
              <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-green-600 px-2 text-sm font-bold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>

        {/* Auth */}
        <div className="flex flex-col gap-1 border-b border-gray-100 p-5">
          {isLoggedIn ? (
            <>
              <Link href="/profile" onClick={onClose} className={iconItem}>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                  <FiUser className="text-xl" />
                </span>
                <span>{session?.user?.name}</span>
              </Link>

              <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="flex items-center gap-4 rounded-xl px-6 py-3 text-lg text-red-600 transition-colors hover:bg-red-50"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
                  <FiLogOut className="text-xl" />
                </span>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" onClick={onClose} className={iconItem}>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <FiUser className="text-xl" />
                </span>
                Sign In
              </Link>
              <Link href="/register" onClick={onClose} className={iconItem}>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                  <FiUserPlus className="text-xl" />
                </span>
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Need help */}
        <div className="p-5">
          <Link
            href="/contact"
            onClick={onClose}
            className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
              <FiHeadphones className="text-2xl" />
            </span>
            <div>
              <div className="font-semibold text-slate-800">Need Help?</div>
              <div className="text-green-600">Contact Support</div>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}
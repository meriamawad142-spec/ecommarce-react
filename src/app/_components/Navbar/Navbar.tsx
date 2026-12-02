"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CategoryType } from "@/api/types/product.type";
import { useSession, signOut } from "next-auth/react";
import { FiLogOut } from "react-icons/fi";
import { FaRegUserCircle } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import MobileMenu from "@/app/_components/MobileMenu/MobileMenu";
import ProfileDropdown from "@/app/_components/ProfileDropdown/ProfileDropdown";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  FiTruck,
  FiPhone,
  FiMail,
  FiUser,
  FiUserPlus,
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiChevronDown,
  FiHeadphones,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { FaGift, FaShoppingCart } from "react-icons/fa";



const featuredNames = [
  "Electronics",
  "Women's Fashion",
  "Men's Fashion",
  "Beauty & Health",
];
export default function Navbar({
  categories = [],
}: {
  categories?: CategoryType[];
}) {
  const [open, setOpen] = useState(false);
  // Fetch categories from the API
    const { count } = useCart();
    const { count: wishlistCount } = useWishlist();
  const pathname = usePathname();
const { data: session, status } = useSession();
const isLoggedIn = status === "authenticated";

const dropdownCategories = featuredNames
  .map((name) =>
    categories.find(
      (c) => c.name.trim().toLowerCase() === name.toLowerCase()
    )
  )
  .filter((c): c is CategoryType => Boolean(c));
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/products" },
    { label: "Categories", href: "/categories", dropdown: true },
    { label: "Brands", href: "/brands" },
  ];

  const mobileLinks = [
    ...navLinks,
    { label: "Sign in", href: "/login", dropdown: false },
  ];

  return (
    <>
      {/* ===== Top bar ===== */}
      <div className="mx-auto hidden lg:block  container max-w-7xl border-b border-gray-100 text-sm text-gray-600 ">
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <FiTruck className="text-green-600" />
              Free Shipping on Orders 500 EGP
            </span>
            <span className="flex items-center gap-2">
              <FaGift className="text-green-600" />
              New Arrivals Daily
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="tel:+18001234567"
              className="flex items-center gap-2 hover:text-green-600"
            >
              <FiPhone /> +1 (800) 123-4567
            </a>
            <a
              href="mailto:support@freshcart.com"
              className="flex items-center gap-2 hover:text-green-600"
            >
              <FiMail /> support@freshcart.com
            </a>
          {isLoggedIn ? (
  <>
    <span className="flex items-center gap-2 border-l border-gray-200 pl-6">
      <FiUser />
      {session?.user?.name}
    </span>
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="flex items-center gap-2 cursor-pointer hover:text-red-500 transition-colors"
    >
      <FiLogOut />
      Sign Out
    </button>
  </>
) : (
  <>
    <Link href="/login" className="flex items-center gap-2 hover:text-green-600">
      <FiUser /> Sign In
    </Link>
    <Link href="/register" className="flex items-center gap-2 hover:text-green-600">
      <FiUserPlus /> Sign Up
    </Link>
  </>
)}
          </div>
        </div>
      </div>

      {/* ===== Main nav ===== */}
      <div className="sticky top-0 z-40 bg-white shadow-sm">
        <nav className="mx-auto  flex container max-w-7xl items-center justify-between gap-4 p-4 lg:gap-9">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 text-2xl font-bold text-gray-800"
          >
            <FaShoppingCart className="text-3xl text-green-600" />
            <span>FreshCart</span>
          </Link>

          {/* Search - واخد المساحة المتاحة */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="hidden lg:flex flex-1 max-w-2xl relative"
          >
            <input
              type="text"
              placeholder="Search for products, brands and more..."
              className="w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-5 pr-12 text-sm outline-none transition focus:border-green-500 focus:bg-white"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-green-600 text-white transition hover:bg-green-700"
            >
              <FiSearch className="text-sm" />
            </button>
          </form>

          {/* Links */}
          <ul className="hidden text-gray-700  hover:text-primary-600 font-medium transition-colors shrink-0 items-center  xl:flex gap-6">
            {navLinks.map((obj) => (
              <li key={obj.label}>
                {obj.dropdown ? (
                  <NavigationMenu>
                    <NavigationMenuList>
                      <NavigationMenuItem>
                        <NavigationMenuTrigger
                          className={`bg-transparent px-0 font-medium  hover:bg-transparent hover:text-green-600 ${
                            pathname === obj.href
                              ? "font-semibold text-green-600"
                              : "text-gray-700"
                          }`}
                        >
                          Categories
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid w-[300px] gap-1 p-3">
                            <li>
                              <NavigationMenuLink
                                render={
                                  <Link
                                    href="/categories"
                                    className="block rounded-md px-4 py-3 text-base text-slate-600 transition-colors hover:bg-green-50 hover:text-green-600"
                                  >
                                    All Categories
                                  </Link>
                                }
                              />
                            </li>

                            {dropdownCategories.map((category) => (
                              <li key={category._id}>
                                <NavigationMenuLink
                                  render={
                                    <Link
                                      href={`/categories/${category._id}`}
                                      className="block rounded-md px-4 py-3 text-base text-slate-600 transition-colors hover:bg-green-50 hover:text-green-600"
                                    >
                                      {category.name}
                                    </Link>
                                  }
                                />
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    </NavigationMenuList>
                  </NavigationMenu>
                ) : (
                  <Link
                    href={obj.href}
                    className={`inline-flex items-center text-sm whitespace-nowrap ${
                      pathname === obj.href
                        ? "font-semibold text-green-600"
                        : "text-gray-700 hover:text-green-600"
                    }`}
                  >
                    {obj.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Support */}
          <div className="flex items-center gap-1 lg:gap-2">
            {/* Support */}
            <Link
              href="/contact"
              className="hidden lg:flex items-center gap-2 pr-3 mr-2 border-r border-gray-200 hover:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
                <FiHeadphones className="text-primary-600 text-xl" />
              </div>

              <div className="text-xs">
                <div className="text-gray-400">Support</div>
                <div className="font-semibold text-gray-700">24/7 Help</div>
              </div>
            </Link>

            {/* Wishlist */}
        {/* Wishlist */}
<Link
  href="/wishlist"
  title="Wishlist"
  aria-label="Wishlist"
  className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group"
>
  <FiHeart className="text-xl text-gray-500 group-hover:text-primary-600 transition-colors" />

  {wishlistCount > 0 && (
    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-[10px] font-bold text-white">
      {wishlistCount}
    </span>
  )}
</Link>

            {/* Cart */}
            <Link
              href="/cart"
              title="Cart"
              aria-label="Cart"
              className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group"
            >
              <FiShoppingCart className="text-xl text-gray-500 group-hover:text-primary-600 transition-colors" />

           {count > 0 && (
  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-[10px] font-bold text-white">
    {count}
  </span>
)}
            </Link>

            {/* Sign In */}
{isLoggedIn ? (
  <ProfileDropdown />
) : (
  <Link href="/login" className="ml-2 hidden items-center gap-2 rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700 lg:flex">
    <FiUser />
    Sign In
  </Link>
)}

            {/* Mobile Menu */}
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="lg:hidden ml-1 w-10 h-10 rounded-full bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center transition-colors"
            >
              <FiMenu />
            </button>
          </div>

          {/* Actions */}
        </nav>
      </div>

      {/* ===== Mobile menu ===== */}
   <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

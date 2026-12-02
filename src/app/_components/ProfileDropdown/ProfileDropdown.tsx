"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { FaRegUserCircle } from "react-icons/fa";
import { FiBox, FiHeart, FiLogOut, FiMapPin, FiSettings, FiUser } from "react-icons/fi";

const items = [
  { label: "My Profile", href: "/profile", icon: FiUser },
  { label: "My Orders", href: "/allorders", icon: FiBox },
  { label: "My Wishlist", href: "/wishlist", icon: FiHeart },
  { label: "Addresses", href: "/profile/addresses", icon: FiMapPin },
  { label: "Settings", href: "/profile/settings", icon: FiSettings },
];

export default function ProfileDropdown() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative hidden lg:block">
  <button
  onClick={() => setOpen((o) => !o)}
  aria-label="Profile menu"
  className="group rounded-full p-2.5 transition-colors hover:bg-gray-100"
>
  <FaRegUserCircle className="text-2xl text-gray-500 transition-colors group-hover:text-green-600" />
</button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-3 w-80 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-2xl">
          <div className="flex items-center gap-4 border-b border-gray-100 p-5">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
              <FaRegUserCircle />
            </span>
            <span className="text-lg font-semibold text-slate-800">
              {session?.user?.name}
            </span>
          </div>

          <nav className="flex flex-col p-3">
            {items.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-4 rounded-xl px-3 py-3 text-lg text-slate-600 hover:bg-gray-50 hover:text-green-600"
              >
                <Icon className="text-xl text-gray-400" />
                {label}
              </Link>
            ))}
          </nav>

          <div className="border-t border-gray-100 p-3">
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="flex w-full items-center gap-4 rounded-xl px-3 py-3 text-lg text-red-600 hover:bg-red-50"
            >
              <FiLogOut className="text-xl" />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
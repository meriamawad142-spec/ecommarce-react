"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiChevronRight, FiMapPin, FiSettings } from "react-icons/fi";

const items = [
  { label: "My Addresses", href: "/profile/addresses", icon: FiMapPin },
  { label: "Settings", href: "/profile/settings", icon: FiSettings },
];

export default function AccountSidebar() {
  const pathname = usePathname();

  return (
    <aside className="h-fit rounded-3xl border border-gray-100 bg-white shadow-sm">
      <h2 className="border-b border-gray-100 px-6 py-5 text-lg font-bold text-slate-900">
        My Account
      </h2>

      <nav className="flex flex-col gap-2 p-3">
        {items.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-4 rounded-2xl px-3 py-3 text-lg transition-colors ${
                active
                  ? "bg-green-50 text-green-700"
                  : "text-slate-600 hover:bg-gray-50"
              }`}
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                  active ? "bg-green-500 text-white" : "bg-gray-100 text-gray-500"
                }`}
              >
                <Icon className="text-xl" />
              </span>
              <span className="flex-1">{label}</span>
              <FiChevronRight
                className={active ? "text-green-600" : "text-gray-400"}
              />
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
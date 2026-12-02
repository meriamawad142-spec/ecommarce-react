import Link from "next/link";
import { FiFilter, FiX } from "react-icons/fi";
import type { ReactNode } from "react";

const colors = {
  green: "bg-green-100 text-green-700",
  purple: "bg-purple-100 text-purple-700",
};

export default function ActiveFilters({
  name,
  icon,
  clearHref = "/",
  color = "green",
}: {
  name: string;
  icon?: ReactNode;
  clearHref?: string;
  color?: keyof typeof colors;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2 text-gray-700">
        <FiFilter className="h-5 w-5 fill-current" />
        <span>Active Filters:</span>
      </div>

      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 ${colors[color]}`}
      >
        {icon}
        {name}
        <Link href={clearHref} aria-label="Remove filter">
          <FiX className="h-4 w-4" />
        </Link>
      </span>

      <Link
        href={clearHref}
        className="text-gray-600 underline hover:text-gray-900"
      >
        Clear all
      </Link>
    </div>
  );
}
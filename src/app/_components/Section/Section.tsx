import Link from "next/link";
import React from 'react'
import { FaBoxOpen } from 'react-icons/fa'
import HomeCategories from '../HomeCategories/HomeCategories';
const gradients = {
  green: "from-green-600 via-green-500 to-green-400",
  purple: "from-violet-600 via-purple-500 to-fuchsia-400",
};
export default function Section({
  title,
  description,
  icon,
  parent, 
    color = "green",
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  parent?: { label: string; href: string };
  color?: keyof typeof gradients;
}) {
  return (
    <div className={`bg-linear-to-br ${gradients[color]} text-white`}>
      <div className="container mx-auto px-4 py-10 sm:py-14">
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/70">
          <Link href="/" className="hover:text-white">Home</Link>
          <span className="text-white/40">/</span>

          {parent && (
            <>
              <Link href={parent.href} className="hover:text-white">
                {parent.label}
              </Link>
              <span className="text-white/40">/</span>
            </>
          )}

          <span className="font-medium text-white">{title}</span>
        </nav>

        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-3xl shadow-xl ring-1 ring-white/30 backdrop-blur-sm">
            {icon}
          </div>
          <div>
            <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
            <p className="mt-1 text-white/80">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

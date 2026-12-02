"use client";

import { useState } from "react";

export default function ProductGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="min-w-0">
      {/* الصورة الكبيرة */}
      <img
        src={images[active]}
        alt={title}
        className="h-[420px] w-full object-cover"
      />

      {/* الصور الصغيرة */}
      <div className="mt-3 flex gap-3">
        {images.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            className={`h-24 flex-1 cursor-pointer overflow-hidden border-[3px] ${
              i === active ? "border-blue-600" : "border-transparent"
            }`}
          >
            <img src={src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
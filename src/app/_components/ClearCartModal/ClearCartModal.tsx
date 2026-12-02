
"use client";

import type { ReactNode } from "react";

type Props = {
  title: string;
  message: ReactNode;
  icon: ReactNode;
  confirmText: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ClearCartModal({
  title,
  message,
  icon,
  confirmText,
  onConfirm,
  onCancel,
}: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-[725px] rounded-lg bg-white px-6 py-9 text-center shadow-2xl sm:px-12">

        {/* Icon */}
        <div className="mx-auto mb-6 flex h-[90px] w-[90px] items-center justify-center rounded-full bg-red-100 text-red-500">
          {icon}
        </div>

        {/* Title */}
        <h2 className="mb-3 text-2xl font-bold text-gray-900">
          {title}
        </h2>

        {/* Message */}
        <p className="mx-auto mb-12 max-w-[550px] text-lg leading-8 text-gray-500">
          {message}
        </p>

        {/* Buttons */}
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <button
            onClick={onCancel}
            className="rounded-2xl bg-gray-100 px-8 py-4 text-lg font-semibold text-gray-700 transition hover:bg-gray-200"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="rounded-2xl bg-red-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-red-700"
          >
            {confirmText}
          </button>
        </div>

      </div>
    </div>
  );
}

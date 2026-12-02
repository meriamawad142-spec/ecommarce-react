"use client";

import { useState } from "react";
import { FiHeart } from "react-icons/fi";
import { useWishlist } from "@/context/WishlistContext";

type Props = {
  productId: string;
  showText?: boolean;
  className?: string;
};

export default function WishlistBtn({
  productId,
  showText = false,
  className = "",
}: Props) {
  const { isInWishlist, addProduct, removeProduct } = useWishlist();
  const [loading, setLoading] = useState(false);

  const isFavorite = isInWishlist(productId);

  async function handleWishlist() {
    if (loading) return;

    setLoading(true);

    try {
      if (isFavorite) {
        await removeProduct(productId);
      } else {
        await addProduct(productId);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleWishlist}
      disabled={loading}
      aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
      className={className}
    >
      <FiHeart
        className={isFavorite ? "fill-red-500 text-red-500" : ""}
      />

      {showText && (
        <span>
          {isFavorite ? "Remove from Wishlist" : "Add to Wishlist"}
        </span>
      )}
    </button>
  );
}
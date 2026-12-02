
"use client";

import { addToCart, updateProductQuantity } from "@/actions/cart.action";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { FiPlus, FiShoppingCart } from "react-icons/fi";
import { FaCheck } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { ProductType } from "@/api/types/product.type";

type Props = {
  product: ProductType;
  quantity?: number;
  variant?: "full" | "icon";
  className?: string;
};

const styles = {
  full: "flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary-600 text-sm font-semibold text-white transition hover:bg-primary-700 disabled:opacity-70",
  icon: "flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white transition hover:bg-primary-700 disabled:opacity-70",
};

export default function AddBtn({
  product,
  quantity = 1,
  variant = "full",
  className = "",
}: Props) {
  const [loading, setLoading] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const { setCount, addGuestProduct } = useCart();
  const { status } = useSession();

  async function handleAdd() {
    if (loading || isAdded || status === "loading") return;

    try {
      setLoading(true);

      if (status === "unauthenticated") {
      
        addGuestProduct(product, quantity);
      } else {
     
       const res = await addToCart(product._id);
if (res.status !== "success") return;

if (quantity > 1) {

  const current = res.data?.products?.find(
    (p: any) => p.product === product._id || p.product?._id === product._id,
  );
  const finalCount = (current?.count ?? 1) - 1 + quantity;
  await updateProductQuantity(product._id, finalCount);
}

setCount((prev) => prev + quantity);
      }

      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        handleAdd();
      }}
      disabled={loading || status === "loading"}
      aria-label={isAdded ? "Added to cart" : "Add to cart"}
      className={`${styles[variant]} cursor-pointer transition ${
        isAdded ? "!bg-green-500 hover:!bg-green-500" : ""
      } ${className}`}
    >
      {isAdded ? (
        variant === "icon" ? (
          <FaCheck />
        ) : (
          <>
            <FaCheck />
            Added to Cart
          </>
        )
      ) : variant === "full" ? (
        <>
          <FiShoppingCart />
          Add to Cart
        </>
      ) : (
        <FiPlus />
      )}
    </button>
  );
}

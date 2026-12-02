"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from "react";
import { useSession } from "next-auth/react";
import { ProductType } from "@/api/types/product.type";
import { addToCart, getCartCount } from "@/actions/cart.action";
import { toast } from "@/components/ui/toast";

export type GuestCartItem = {
  product: ProductType;
  count: number;
};

type CartContextType = {
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
  guestCart: GuestCartItem[];
  setGuestCart: React.Dispatch<React.SetStateAction<GuestCartItem[]>>;
  addGuestProduct: (product: ProductType, quantity: number) => void;
};

export const CartContext = createContext<CartContextType>({
  count: 0,
  setCount: () => {},
  guestCart: [],
  setGuestCart: () => {},
  addGuestProduct: () => {},
});

export function CartProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  const [guestCart, setGuestCart] = useState<GuestCartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const isMerging = useRef(false);
  const { status } = useSession();

  // Read guest cart from localStorage once
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("guestCart");
      if (savedCart) {
        setGuestCart(JSON.parse(savedCart));
      }
    } catch (error) {
      console.log("Could not read guest cart:", error);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save guest cart to localStorage (guest only)
  useEffect(() => {
    if (!isInitialized || status !== "unauthenticated") return;
    localStorage.setItem("guestCart", JSON.stringify(guestCart));
  }, [guestCart, isInitialized, status]);

  // Get count from API when user is logged in
  useEffect(() => {
    if (!isInitialized || status !== "authenticated") return;

    async function loadCartCount() {
      try {
        const total = await getCartCount();
        setCount(total);
      } catch (error) {
        console.log(error);
      }
    }

    loadCartCount();
  }, [status, isInitialized]);

  // Get count from localStorage cart when user is a guest
  useEffect(() => {
    if (!isInitialized || status !== "unauthenticated") return;

    const total = guestCart.reduce((sum, item) => sum + item.count, 0);
    setCount(total);
  }, [guestCart, status, isInitialized]);

  // Merge guest cart into the user's account after login
  useEffect(() => {
    if (
      !isInitialized ||
      status !== "authenticated" ||
      guestCart.length === 0 ||
      isMerging.current
    ) {
      return;
    }

    async function mergeGuestCart() {
      isMerging.current = true;

      let allSucceeded = true;

      try {
        for (const item of guestCart) {
          for (let i = 0; i < item.count; i++) {
            const res = await addToCart(item.product._id);

            if (res.status !== "success") {
              console.log("Failed to merge:", item.product.title);
              allSucceeded = false;
              break;
            }
          }

          if (!allSucceeded) break;
        }

        if (allSucceeded) {
          localStorage.removeItem("guestCart");
          setGuestCart([]);

          toast.add({
            type: "success",
            description: "Your cart items have been saved to your account 🛒",
          });
        } else {
          toast.add({
            type: "error",
            description: "Some cart items couldn't be saved. Please check your cart.",
          });
        }

        const apiCount = await getCartCount();
        setCount(apiCount);
      } catch (error) {
        console.log("Guest cart merge error:", error);
      } finally {
        isMerging.current = false;
      }
    }

    mergeGuestCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInitialized, status]);

  // Add product to guest cart
  function addGuestProduct(product: ProductType, quantity: number) {
    setGuestCart((prev) => {
      const existing = prev.find((item) => item.product._id === product._id);

      if (existing) {
        return prev.map((item) =>
          item.product._id === product._id
            ? { ...item, count: item.count + quantity }
            : item
        );
      }

      return [...prev, { product, count: quantity }];
    });
  }

  return (
    <CartContext.Provider
      value={{ count, setCount, guestCart, setGuestCart, addGuestProduct }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
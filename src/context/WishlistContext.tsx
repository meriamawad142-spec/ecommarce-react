
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "@/actions/wishlist.action";

type WishlistContextType = {
  wishlist: string[];
  count: number;
  addProduct: (productId: string) => Promise<void>;
  removeProduct: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
};

const WishlistContext = createContext<WishlistContextType>({
  wishlist: [],
  count: 0,
  addProduct: async () => {},
  removeProduct: async () => {},
  isInWishlist: () => false,
});

export function WishlistProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [wishlist, setWishlist] = useState<string[]>([]);

  async function getUserWishlist() {
    const res = await getWishlist();

    if (res.status === "success") {
      const ids = res.data.map(
        (item: any) => item._id
      );

      setWishlist(ids);
    }
  }

  async function addProduct(productId: string) {
    const res = await addToWishlist(productId);

    if (res.status === "success") {
      setWishlist((prev) => [...prev, productId]);
    }
  }

  async function removeProduct(productId: string) {
    const res = await removeFromWishlist(productId);

    if (res.status === "success") {
      setWishlist((prev) =>
        prev.filter((id) => id !== productId)
      );
    }
  }

  function isInWishlist(productId: string) {
    return wishlist.includes(productId);
  }

  useEffect(() => {
    getUserWishlist();
  }, []);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        count: wishlist.length,
        addProduct,
        removeProduct,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);

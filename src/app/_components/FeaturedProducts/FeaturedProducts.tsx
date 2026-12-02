import React from "react";
import { Button } from "@base-ui/react";
import Image from "next/image";
import { FaRegStar } from "react-icons/fa";
import { getAllProducts } from "@/api/services/routemisr.service";
import ProductCart from "../ProductCart/ProductCart";
import { ProductType } from "@/api/types/product.type";
import Link from "next/link";

import Title from "../Title/Title";
import DisplayProducts from "../DisplayProducts/DisplayProducts";
export default async function FeaturedProducts() {
  const allProducts = await getAllProducts();

  return (
    <div className="container p-4 mx-auto my-8">
      <DisplayProducts products={allProducts ?? []} />
    </div>
  );
}
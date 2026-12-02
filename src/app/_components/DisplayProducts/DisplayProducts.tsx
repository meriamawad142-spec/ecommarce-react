import React from 'react'

import ProductCart from "../ProductCart/ProductCart";
import { ProductType } from "@/api/types/product.type";
type DisplayProductsProps = {
  products: ProductType[];
};
export default function DisplayProducts({ products }: DisplayProductsProps) {
  return (
    <div className="flex flex-wrap">
      {products.map((product) => (
        <div
         
          key={product._id}
          className="w-full md:w-1/3 sm:w-1/2 lg:w-1/4 xl:w-1/5 p-2"
        >
          <ProductCart product={product} />
        </div>
      ))}
    </div>
  );
}

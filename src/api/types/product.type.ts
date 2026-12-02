
export interface SubcategoryType {
  _id: string;
  name: string;
  slug: string;
}

export interface CategoryType {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface BrandType {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface ProductType {
  images: string[];
  subcategory: SubcategoryType[];
  ratingsQuantity: number;
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  imageCover: string;
  category: CategoryType;
  brand: BrandType;
  ratingsAverage: number;
  createdAt: string;
  updatedAt: string;
  id: string;
  sold: number;
  availableColors?: string[];
priceAfterDiscount?: number;
}

export interface CartProductType {
  _id: string;
  count: number;
  price: number;
  product: ProductType;
}

export interface CartType {
  _id: string;
  cartOwner: string;
  products: CartProductType[];
  totalCartPrice: number;
}
export interface WishlistResponseType {
  status: string;
  count: number;
  data: ProductType[];
}
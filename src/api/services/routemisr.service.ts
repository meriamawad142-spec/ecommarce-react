import { BrandType, CategoryType, ProductType } from "./../types/product.type";

const API = "https://ecommerce.routemisr.com/api/v1";


export async function getAllProducts(): Promise<ProductType[] | undefined> {
  try {
    const res = await fetch(`${API}/products`, { cache: "no-store" });
    if (!res.ok) return undefined;

    const data = await res.json();
    return data.data;
  } catch {
    return undefined;
  }
}

export async function getSingleProduct(
  id: string,
): Promise<ProductType | undefined> {
  try {
    const res = await fetch(`${API}/products/${id}`, { cache: "no-store" });
    if (!res.ok) return undefined;

    const data = await res.json();
    return data.data;
  } catch {
    return undefined;
  }
}

export async function getAllCategories(): Promise<CategoryType[]> {
  try {
    const res = await fetch(`${API}/categories`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("Failed to fetch categories");

    const data = await res.json();
    return data.data;
  } catch (err) {
    console.log(err);
    return [];
  }
}

export async function getCategoryById(
  id: string,
): Promise<CategoryType | null> {
  try {
    const res = await fetch(`${API}/categories/${id}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("Failed to fetch category");

    const data = await res.json();
    return data.data;
  } catch (err) {
    console.log(err);
    return null;
  }
}

export async function getProductsByCategory(id: string) {
  try {
    const res = await fetch(`${API}/products?category=${id}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch products");

    const data = await res.json();
    return data.data ?? [];
  } catch (err) {
    console.log(err);
    return [];
  }
}


export async function getAllBrands(): Promise<BrandType[]> {
  try {
    const res = await fetch(`${API}/brands`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("Failed to fetch brands");

    const data = await res.json();
    return data.data;
  } catch (err) {
    console.log(err);
    return [];
  }
}

export async function getBrandById(id: string): Promise<BrandType | null> {
  try {
    const res = await fetch(`${API}/brands/${id}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;

    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}

export async function getProductsByBrand(id: string) {
  try {
    const res = await fetch(`${API}/products?brand=${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return [];

    const json = await res.json();
    return json.data ?? [];
  } catch {
    return [];
  }
}

// 
export async function getUserOrders(userId: string) {
  try {
    const res = await fetch(`${API}/orders/user/${userId}`, {
      cache: "no-store",
    });
    if (!res.ok) return [];

    return await res.json(); 
  } catch {
    return [];
  }
}
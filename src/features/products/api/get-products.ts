import { Product } from "../types";

export async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();

  return data.products.map((p: any) => ({
    id: p.id,
    name: p.title,
    price: p.price,
    thumbnail: p.thumbnail,
    discountPercentage: p.discountPercentage,
    rating: p.rating,
    sold: Math.floor(Math.random() * 1000),
    location: "TP. Hồ Chí Minh",
  }));
}

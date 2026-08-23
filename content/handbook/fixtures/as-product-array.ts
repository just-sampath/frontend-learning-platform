// Week 5 day 5 planted review. Do not copy this pattern into Product Explorer.

type Product = { id: string; name: string; price: number };

export async function loadProducts(url: string): Promise<Product[]> {
  const response = await fetch(url);
  const data = await response.json();
  return data as Product[];
}

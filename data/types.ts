export const categories = [
  "Perfumes",
  "Body Sprays",
  "Body Mists",
  "Body Oils",
] as const;

export type Category = (typeof categories)[number];

export type Product = {
  id: string;
  name: string;
  category: Category;
  notes: string;
  size: string;
  price: number;
  image: string;
};
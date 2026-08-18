export type Product = {
  id: number;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  tag?: string;
  specs: string[];
  img: string;
  accent: string;
};

export const BRANDS = [
  "Все",
  "Apple",
  "Samsung",
  "Xiaomi",
  "Google",
  "OnePlus",
  "Nothing",
] as const;

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "iPhone 17 Pro",
    brand: "Apple",
    price: 124990,
    oldPrice: 134990,
    tag: "Хит",
    specs: ['6.3" LTPO · 120 Гц', "A19 Pro · 256 ГБ", "48 Мп · 3 камеры"],
    img: "https://image.qwenlm.ai/generated-images/f207a1ce-475d-4aa9-bf1c-f99d4682e1f4/_result.png",
    accent: "#ff6a2b",
  },
  {
    id: 2,
    name: "Galaxy S25 Ultra",
    brand: "Samsung",
    price: 104990,
    tag: "Новинка",
    specs: ['6.9" AMOLED · 120 Гц', "8 Elite · 512 ГБ", "200 Мп · S Pen"],
    img: "https://image.qwenlm.ai/generated-images/33a91965-8754-42fe-8675-5093f5ad6c83/_result.png",
    accent: "#7dd8ff",
  },
  {
    id: 3,
    name: "Xiaomi 15 Ultra",
    brand: "Xiaomi",
    price: 84990,
    oldPrice: 94990,
    tag: "−11%",
    specs: ['6.73" LTPO · 120 Гц', "8 Elite · 256 ГБ", "Leica · дюйм"],
    img: "https://image.qwenlm.ai/generated-images/17082f43-94ba-4c5e-9389-4df93d7f8e14/_result.png",
    accent: "#f4d47c",
  },
  {
    id: 4,
    name: "Pixel 10 Pro",
    brand: "Google",
    price: 79990,
    specs: ['6.3" OLED · 120 Гц', "Tensor G5 · 256 ГБ", "7 лет обновлений"],
    img: "https://image.qwenlm.ai/generated-images/fb051bd3-6bb7-441c-a366-8bf1b0266a9a/_result.png",
    accent: "#a9c6ff",
  },
  {
    id: 5,
    name: "OnePlus 13",
    brand: "OnePlus",
    price: 64990,
    tag: "Хит",
    specs: ['6.82" LTPO · 120 Гц', "8 Elite · 256 ГБ", "6000 мА·ч · 100 Вт"],
    img: "https://image.qwenlm.ai/generated-images/cad39076-d601-402d-8c92-11eddb18fdff/_result.png",
    accent: "#69d58c",
  },
  {
    id: 6,
    name: "Nothing Phone (3)",
    brand: "Nothing",
    price: 49990,
    tag: "Trade-in",
    specs: ['6.67" AMOLED · 120 Гц', "8s Gen 4 · 256 ГБ", "Glyph Interface"],
    img: "https://image.qwenlm.ai/generated-images/4e09728d-a5da-44fa-a25a-9a1ac94a2990/_result.png",
    accent: "#e5ebf5",
  },
];

export function formatPrice(value: number): string {
  return value.toLocaleString("ru-RU") + " ₽";
}

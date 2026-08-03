export interface Category {
  id: string;
  name: string;
  subtitle: string;
  itemCount: string;
  image: string;
  tag: string;
  href: string;
}

export interface Product {
  id: string;
  name: string;
  category: "women" | "men" | "kids";
  price: string;
  originalPrice?: string;
  tag?: string;
  image: string;
  material: string;
}

export const categories: Category[] = [
  {
    id: "women",
    name: "WOMEN",
    subtitle: "Architectural Tailoring & Pure Cashmere",
    itemCount: "148 CURATED ITEMS",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
    tag: "AUTUMN / WINTER '24",
    href: "/collections/women",
  },
  {
    id: "men",
    name: "MEN",
    subtitle: "Structured Outerwear & Modern Essentials",
    itemCount: "112 CURATED ITEMS",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    tag: "NEW RELEASES",
    href: "/collections/men",
  },
  {
    id: "kids",
    name: "KIDS",
    subtitle: "Organic Linen & Softest Cashmere Knits",
    itemCount: "64 CURATED ITEMS",
    image:
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=900&q=80",
    tag: "MINI ATELIER",
    href: "/collections/kids",
  },
];

export const products: Product[] = [
  {
    id: "w1",
    name: "Double-Breasted Cashmere Trench Coat",
    category: "women",
    price: "$1,850",
    tag: "ATELIER EXCLUSIVE",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    material: "100% Virgin Cashmere",
  },
  {
    id: "m1",
    name: "Architectural Charcoal Wool Blazer",
    category: "men",
    price: "$1,420",
    tag: "NEW ARRIVAL",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
    material: "Italian Merino Wool",
  },
  {
    id: "k1",
    name: "Organic Honeycomb Knit Sweater Set",
    category: "kids",
    price: "$280",
    tag: "MINI ESSENTIAL",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    material: "100% Organic Cotton",
  },
  {
    id: "w2",
    name: "Silk Twill Drape Midi Dress",
    category: "women",
    price: "$980",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    material: "Mulberry Silk",
  },
  {
    id: "m2",
    name: "Merino Wool Turtleneck Sweater",
    category: "men",
    price: "$650",
    tag: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    material: "Fine Merino Wool",
  },
  {
    id: "k2",
    name: "Soft Linen Trousers & Cardigan",
    category: "kids",
    price: "$340",
    image:
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=80",
    material: "Washed Belgian Linen",
  },
];

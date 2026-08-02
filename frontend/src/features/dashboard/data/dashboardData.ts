import womensImg from "@/assets/Dashboard/womens.png";
import mensImg from "@/assets/Dashboard/mens.png";
import kidsImg from "@/assets/Dashboard/kids.png";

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

export interface Order {
  id: string;
  date: string;
  items: string;
  total: string;
  status: "In Transit" | "Delivered" | "Processing";
  trackingNumber: string;
}

export const categories: Category[] = [
  {
    id: "women",
    name: "WOMEN",
    subtitle: "Architectural Tailoring & Pure Cashmere",
    itemCount: "148 CURATED ITEMS",
    image: womensImg,
    tag: "AUTUMN / WINTER '24",
    href: "/collections/women",
  },
  {
    id: "men",
    name: "MEN",
    subtitle: "Structured Outerwear & Modern Essentials",
    itemCount: "112 CURATED ITEMS",
    image: mensImg,
    tag: "NEW RELEASES",
    href: "/collections/men",
  },
  {
    id: "kids",
    name: "KIDS",
    subtitle: "Organic Linen & Softest Cashmere Knits",
    itemCount: "64 CURATED ITEMS",
    image: kidsImg,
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
    image: womensImg,
    material: "100% Virgin Cashmere",
  },
  {
    id: "m1",
    name: "Architectural Charcoal Wool Blazer",
    category: "men",
    price: "$1,420",
    tag: "NEW ARRIVAL",
    image: mensImg,
    material: "Italian Merino Wool",
  },
  {
    id: "k1",
    name: "Organic Honeycomb Knit Sweater Set",
    category: "kids",
    price: "$280",
    tag: "MINI ESSENTIAL",
    image: kidsImg,
    material: "100% Organic Cotton",
  },
  {
    id: "w2",
    name: "Silk Twill Drape Midi Dress",
    category: "women",
    price: "$980",
    image: womensImg,
    material: "Mulberry Silk",
  },
  {
    id: "m2",
    name: "Merino Wool Turtleneck Sweater",
    category: "men",
    price: "$650",
    tag: "BESTSELLER",
    image: mensImg,
    material: "Fine Merino Wool",
  },
  {
    id: "k2",
    name: "Soft Linen Trousers & Cardigan",
    category: "kids",
    price: "$340",
    image: kidsImg,
    material: "Washed Belgian Linen",
  },
];

export const recentOrders: Order[] = [
  {
    id: "ELG-89021",
    date: "OCTOBER 28, 2026",
    items: "Double-Breasted Cashmere Trench Coat (x1)",
    total: "$1,850.00",
    status: "In Transit",
    trackingNumber: "DHL-9842019482",
  },
  {
    id: "ELG-87410",
    date: "OCTOBER 14, 2026",
    items: "Merino Wool Turtleneck Sweater (x2)",
    total: "$1,300.00",
    status: "Delivered",
    trackingNumber: "FEDEX-8831092841",
  },
];

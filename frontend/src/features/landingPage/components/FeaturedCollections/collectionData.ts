import homeEditImg from "@/assets/Collections/home_edit.png";
import bagsImg from "@/assets/Collections/bags.png";
import objectsImg from "@/assets/Collections/objects.png";
import mensImg from "@/assets/Collections/mens.png";

export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
  isMain?: boolean;
}

export const featuredCollections: CollectionItem[] = [
  {
    id: "home-edit",
    title: "The At-Home Edit",
    subtitle: "Refined comfort for everyday life at home.",
    image: homeEditImg,
    href: "/collections/at-home",
    isMain: true,
  },
  {
    id: "bags",
    title: "Architectural Bags",
    subtitle: "Form meets function.",
    image: bagsImg,
    href: "/collections/bags",
  },
  {
    id: "objects",
    title: "Sculptural Objects",
    subtitle: "Art for the everyday.",
    image: objectsImg,
    href: "/collections/objects",
  },
  {
    id: "mens",
    title: "Men's Essentials",
    subtitle: "The foundation of a modern wardrobe.",
    image: mensImg,
    href: "/collections/mens",
  },
];

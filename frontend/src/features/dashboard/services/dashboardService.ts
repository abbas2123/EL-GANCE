import { publicApi } from "@/services/api";

export interface DashboardCategory {
  id: string;
  name: string;
  subtitle: string;
  itemCount: string;
  image: string;
  tag: string;
  href: string;
}

export interface DashboardProduct {
  id: string;
  name: string;
  category: "women" | "men" | "kids";
  price: string;
  originalPrice?: string;
  tag?: string;
  image: string;
  material: string;
}

export const dashboardService = {
  getOverview: () =>
    publicApi.get<{
      success: boolean;
      categories: DashboardCategory[];
      products: DashboardProduct[];
    }>("/dashboard/overview"),
  search: (query: string) =>
    publicApi.get<{ success: boolean; items: DashboardProduct[] }>(
      `/dashboard/search?q=${encodeURIComponent(query)}`,
    ),
};

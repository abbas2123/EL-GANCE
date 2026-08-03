import { Router } from "express";
import { categories, products } from "../data/dashboardData.js";

const router = Router();

router.get("/overview", (_req, res) => {
  res.json({
    success: true,
    categories,
    products,
  });
});

router.get("/search", (req, res) => {
  const query = String(req.query.q || "")
    .trim()
    .toLowerCase();

  if (!query) {
    return res.json({ success: true, items: [] });
  }

  const normalizedProducts = products.map((product) => {
    const haystack =
      `${product.name} ${product.material} ${product.category} ${product.tag ?? ""}`.toLowerCase();
    const exact = haystack.includes(query) ? 3 : 0;
    const startsWith = haystack.startsWith(query) ? 2 : 0;
    const tokenMatch = haystack.split(/\s+/).includes(query) ? 1 : 0;
    const score = exact + startsWith + tokenMatch;

    return { ...product, score };
  });

  const ranked = normalizedProducts
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(({ score, ...item }) => item);

  return res.json({ success: true, items: ranked });
});

export default router;

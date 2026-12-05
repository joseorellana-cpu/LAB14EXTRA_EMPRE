export function filterProducts(products, { query = "", category = "all", maxPrice = null } = {}) {
  const q = query.trim().toLowerCase();
  return products.filter((p) => {
    const byQuery = q === "" || p.name.toLowerCase().includes(q);
    const byCategory = category === "all" || category === "" || p.category === category;
    const byPrice = maxPrice === null || p.price <= maxPrice;
    // Every active filter must hold at the same time (AND), never "any of them" (OR).
    return byQuery && byCategory && byPrice;
  });
}

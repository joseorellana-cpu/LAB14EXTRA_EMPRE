// TODO (parte 1): filtrar el catálogo del cliente. Es una función PURA: no muta `products`.
//
//   query     texto que se busca en el nombre; sin distinguir mayúsculas y sin espacios en los bordes ("" no filtra)
//   category  nombre de una categoría; "all" (o "") no filtra
//   maxPrice  precio máximo en CÉNTIMOS, inclusive; null no filtra
//
// Los tres filtros se COMBINAN: un producto aparece solo si cumple todos los que están activos.
// Devuelve un arreglo nuevo con el orden original. Pista: src/test/filterProducts.test.js.
export function filterProducts(products, { query = "", category = "all", maxPrice = null } = {}) {
  const text = String(query ?? "").trim().toLowerCase();
  const byCategory = category && category !== "all";
  const byPrice = maxPrice !== null && maxPrice !== undefined;

  // Every active filter must hold: the conditions are combined with AND.
  return products.filter(
    (product) =>
      (!text || product.name.toLowerCase().includes(text)) &&
      (!byCategory || product.category === category) &&
      (!byPrice || product.price <= maxPrice)
  );
}

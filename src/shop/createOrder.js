// TODO (parte 4): la lógica del SERVIDOR al recibir un pedido (en el curso sería la vista de Django REST Framework).
//
//   payload  { customer, lines, payment, total? }   `total` es el que calculó el navegador: NO se usa
//   catalog  el catálogo del servidor
//
// 1. Valida el pedido COMPLETO con validateOrder. Si hay errores, lanza un Error("Pedido inválido") con una propiedad
//    `errors` (el arreglo de validateOrder): Object.assign(new Error("Pedido inválido"), { errors }).
// 2. Calcula subtotal, envío y total con orderTotal y el catálogo.
// 3. Devuelve el pedido creado: { id, status: "creado", customer, payment, lines, subtotal, shipping, total }
//    - id con la forma "PED-0001", "PED-0002"... (un contador del módulo)
//    - lines: [{ productId, name, qty, unitPrice }] con el nombre y el precio del CATÁLOGO (el precio de ese momento)
//
// Es una función async: devuelve una promesa. Pista: src/test/createOrder.test.js.
import { validateOrder } from "./validateOrder.js";
import { orderTotal } from "./orderTotal.js";

let lastId = 0;

export async function createOrder(payload, catalog) {
  // 1. The server validates the WHOLE order again: it does not trust what the form already checked.
  const errors = validateOrder(payload, catalog);
  if (errors.length > 0) throw Object.assign(new Error("Pedido inválido"), { errors });

  // 2. The total is recalculated from the catalog; payload.total and line.price are ignored on purpose.
  const { subtotal, shipping, total } = orderTotal(payload.lines, catalog);

  // 3. Each line keeps the catalog name and price at the moment of the purchase.
  const lines = payload.lines.map(({ productId, qty }) => {
    const product = catalog.find((p) => p.id === productId);
    return { productId, name: product.name, qty, unitPrice: product.price };
  });

  lastId += 1;
  return {
    id: `PED-${String(lastId).padStart(4, "0")}`,
    status: "creado",
    customer: { ...payload.customer },
    payment: { ...payload.payment },
    lines,
    subtotal,
    shipping,
    total,
  };
}

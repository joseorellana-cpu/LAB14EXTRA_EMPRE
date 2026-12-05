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
export async function createOrder(payload, catalog) {
  return {};
}

import { useState } from "react";

export const STEPS = ["datos", "pago", "resumen"];
export const EMPTY_FORM = { name: "", email: "", phone: "", address: "", method: "card" };

// TODO (parte 5): el hook del checkout por pasos. Los pasos son "datos" -> "pago" -> "resumen" y, al crearse el
// pedido, "confirmado". Recibe { lines, catalog, createOrder }: createOrder es la función que habla con el servidor
// (se inyecta, como fetchPlans en la S11: así la prueba controla cuándo y cómo responde).
//
// Devuelve { step, form, errors, submitting, order, error, setField, next, back, submit, reset }:
//
//   step, form   el paso actual y todo lo escrito (name, email, phone, address, method). Empieza en "datos" con EMPTY_FORM.
//   setField(name, value)  actualiza un campo del formulario sin tocar los demás.
//   next()       valida SOLO los campos del paso actual con validateOrder (datos: name, email, phone, address; pago: payment).
//                Si hay errores: `errors` queda como { campo: código } (por ejemplo { email: "email" }), no avanza y
//                devuelve false. Si no: borra los errores, avanza un paso y devuelve true. Desde "resumen" no hace nada.
//   back()       vuelve un paso (no baja de "datos"), borra errores y CONSERVA todo lo escrito.
//   submit()     solo en "resumen". Llama UNA vez a createOrder({ customer, lines, payment, total }) donde lines son
//                { productId, qty, price } de las líneas del carrito y total es orderTotal(...).total (provisional).
//                Mientras espera, submitting es true. Si responde: guarda `order` y pasa a "confirmado". Si falla:
//                guarda el error en `error`, vuelve a submitting false y se queda en "resumen" para reintentar.
//                Una segunda llamada mientras hay una en vuelo NO envía otro pedido, ni siquiera si ocurre en el mismo
//                instante (antes de que React dibuje de nuevo).
//   reset()      vuelve a empezar.
//
// Importa validateOrder y orderTotal de "./validateOrder.js" y "./orderTotal.js". Pista: src/test/useCheckout.test.jsx.
export function useCheckout({ lines, catalog, createOrder }) {
  const [step] = useState("datos");
  return {
    step,
    form: EMPTY_FORM,
    errors: {},
    submitting: false,
    order: null,
    error: null,
    setField: () => {},
    next: () => false,
    back: () => {},
    submit: async () => null,
    reset: () => {},
  };
}

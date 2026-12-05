import { useRef, useState } from "react";
import { orderTotal } from "./orderTotal.js";
import { validateOrder } from "./validateOrder.js";

export const STEPS = ["datos", "pago", "resumen"];
const FIELDS_BY_STEP = { datos: ["name", "email", "phone", "address"], pago: ["payment"], resumen: [] };
const EMPTY_FORM = { name: "", email: "", phone: "", address: "", method: "card" };

export function useCheckout({ lines, catalog, createOrder }) {
  const [step, setStep] = useState("datos");
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  // One guard per checkout, inside the hook. A ref changes synchronously, so a second click in the same instant
  // (before React re-renders and `submitting` becomes true) already sees it.
  const inFlight = useRef(false);

  const toOrder = () => ({
    customer: { name: form.name, email: form.email, phone: form.phone, address: form.address },
    lines: lines.map((l) => ({ productId: l.productId, qty: l.qty, price: l.price })),
    payment: { method: form.method },
  });

  const setField = (name, value) => setForm((current) => ({ ...current, [name]: value }));

  const next = () => {
    if (step === "resumen" || step === "confirmado") return false;
    const found = validateOrder(toOrder(), catalog).filter((e) => FIELDS_BY_STEP[step].includes(e.field));
    if (found.length > 0) {
      setErrors(Object.fromEntries(found.map((e) => [e.field, e.code])));
      return false;
    }
    setErrors({});
    setStep(STEPS[STEPS.indexOf(step) + 1]);
    return true;
  };

  const back = () => {
    const i = STEPS.indexOf(step);
    if (i <= 0) return;
    // Going back only clears the messages: what the person wrote stays in `form`.
    setErrors({});
    setError(null);
    setStep(STEPS[i - 1]);
  };

  const submit = async () => {
    if (step !== "resumen" || inFlight.current) return null;
    inFlight.current = true;
    setSubmitting(true);
    setError(null);
    try {
      const created = await createOrder({ ...toOrder(), total: orderTotal(lines, catalog).total });
      setOrder(created);
      setStep("confirmado");
      return created;
    } catch (err) {
      setError(err);
      return null;
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  };

  const reset = () => {
    inFlight.current = false;
    setStep("datos");
    setForm(EMPTY_FORM);
    setErrors({});
    setOrder(null);
    setError(null);
  };

  return { step, form, errors, submitting, order, error, setField, next, back, submit, reset };
}

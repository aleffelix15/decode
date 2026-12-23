import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

/* Com "reduzir movimento" ligado as mensagens aparecem de uma vez.
   Um teste pode trocar para false para ver a digitação acontecendo. */
export const preferencias = { reduzirMovimento: true };

window.matchMedia = (query) => ({
  matches: query.includes("prefers-reduced-motion") ? preferencias.reduzirMovimento : false,
  media: query,
  addEventListener() {},
  removeEventListener() {},
});
window.scrollTo = () => {};

afterEach(() => {
  cleanup();
  preferencias.reduzirMovimento = true;
});

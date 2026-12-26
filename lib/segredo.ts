import { createHash, timingSafeEqual } from "node:crypto";

/** Compara em tempo constante; o hash iguala os tamanhos. */
export function iguais(a: string, b: string): boolean {
  const hash = (texto: string) => createHash("sha256").update(texto).digest();
  return timingSafeEqual(hash(a), hash(b));
}

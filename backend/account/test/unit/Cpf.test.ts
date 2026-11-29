import { expect, test } from "vitest";
import Cpf from "../../backend/account/src/domain/Cpf.ts";

test.each(["97456321558", "71428793860", "87748248800"])(
  "Deve verificar um cpf válido: %s",
  (cpf: string) => {
    expect(new Cpf(cpf)).toBeDefined();
  },
);

test.each(["12345678900", "11111111111", null, undefined, "97456321558120000"])(
  "Deve verificar um cpf invalido: %s",
  (cpf: any) => {
    expect(() => new Cpf(cpf)).toThrow(new Error("Invalid document."));
  },
);

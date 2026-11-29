import { test, expect } from "vitest";
import Name from "../../backend/account/src/domain/Name.ts";

test("deve validar o nome", () => {
  const name = new Name("John Doe");
  expect(name).toBeDefined();
});

test.each(["José Silva", "João Pedro", "Maria Conceição"])(
  "deve validar o nome com acentuação: %s",
  (name: string) => {
    expect(new Name(name)).toBeDefined();
  },
);

test.each(["John", "José", undefined, null])(
  "nao deve validar o nome: %s",
  (name: any) => {
    expect(() => new Name(name)).toThrow(new Error("Invalid name."));
  },
);

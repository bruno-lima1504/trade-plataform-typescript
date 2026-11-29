import { expect, test } from "vitest";
import UUID from "../../backend/account/src/domain/UUID.ts";

test("Deve criar um UUID", () => {
  const uuid = UUID.create();
  expect(uuid).toBeDefined();
});

test("Não deve criar um UUID", () => {
  expect(() => new UUID("123456")).toThrow(new Error("Invalid UUID."));
});

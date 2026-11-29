import { test, expect } from "vitest";
import Password, {
  MediumPassword,
  PasswordFactory,
  WeakPassword,
} from "../../backend/account/src/domain/Password.ts";

test("deve validar a senha fraca", () => {
  const password = "1";
  expect(PasswordFactory.create(password, "weak")).toBeDefined();
});

test("deve validar a senha média", () => {
  const password = "asdQWE123";
  expect(PasswordFactory.create(password, "medium")).toBeDefined();
});

test("deve validar a senha forte", () => {
  const password = "asdQWEQW123!";
  expect(PasswordFactory.create(password, "strong")).toBeDefined();
});

test.each(["asd", "asdQWE", "asdQWE1", "asd123"])(
  "Não deve ser uma senha válida: %s",
  (password: string) => {
    expect(() => PasswordFactory.create(password, "medium")).toThrow(
      new Error("Invalid password."),
    );
  },
);

test("Deve verificar a senha", () => {
  const password = new WeakPassword("asdQWE123");
  expect(password.check("asdQWE123")).toBe(true);
});

test("Não deve verificar a senha", () => {
  const password = new MediumPassword("asdQWE123");
  expect(password.check("asdQWE")).toBe(false);
});

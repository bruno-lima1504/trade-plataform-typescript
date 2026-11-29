export default class Name {
  private value: string;
  constructor(name: string) {
    if (!name || !name.match(/(?:\p{L}\p{M}*)+ (?:\p{L}\p{M}*)+/u))
      throw new Error("Invalid name.");
    this.value = name;
  }

  getValue() {
    return this.value;
  }
}

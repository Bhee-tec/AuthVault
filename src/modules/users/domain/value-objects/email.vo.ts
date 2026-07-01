export class Email {
  private constructor(private readonly value: string) {}

  static create(value: string) {
    if (!value.includes("@")) {
      throw new Error("Invalid email format");
    }
    return new Email(value.toLowerCase());
  }

  getValue() {
    return this.value;
  }
}
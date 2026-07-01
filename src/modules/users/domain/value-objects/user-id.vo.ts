import { randomUUID } from "crypto";

export class UserId {
  private constructor(private readonly value: string) {}

  static create(value?: string) {
    return new UserId(value ?? randomUUID());
  }

  getValue() {
    return this.value;
  }
}
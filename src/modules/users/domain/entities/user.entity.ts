import { UserId } from "../value-objects/user-id.vo.js";
import { Email } from "../value-objects/email.vo.js";
import { UserRole } from "../value-objects/user-role.vo.js";

export enum UserStatus {
ACTIVE = "ACTIVE",
DISABLED = "DISABLED",
SUSPENDED = "SUSPENDED",
}

export type UserProps = {
id: UserId;
email: Email;
name: string;
password?: string;

roles: UserRole[];

status: UserStatus;

createdAt: Date;
updatedAt: Date;
};

export class User {
private props: UserProps;

constructor(props: UserProps) {
this.props = props;
}

static create(
props: Omit<UserProps, "createdAt" | "updatedAt">,
): User {
return new User({
...props,
createdAt: new Date(),
updatedAt: new Date(),
});
}

// =========================
// GETTERS
// =========================

get id(): UserId {
return this.props.id;
}

get email(): Email {
return this.props.email;
}

get name(): string {
return this.props.name;
}

get password(): string | undefined {
return this.props.password;
}

get roles(): UserRole[] {
return this.props.roles;
}

get status(): UserStatus {
return this.props.status;
}

get createdAt(): Date {
return this.props.createdAt;
}

get updatedAt(): Date {
return this.props.updatedAt;
}

// =========================
// PROFILE
// =========================

updateName(name: string): void {
this.props.name = name;
this.touch();
}

updateEmail(email: Email): void {
this.props.email = email;
this.touch();
}

// =========================
// ACCOUNT STATUS
// =========================

activate(): void {
this.props.status = UserStatus.ACTIVE;
this.touch();
}

disable(): void {
this.props.status = UserStatus.DISABLED;
this.touch();
}

suspend(): void {
this.props.status = UserStatus.SUSPENDED;
this.touch();
}

isActive(): boolean {
return this.props.status === UserStatus.ACTIVE;
}

isDisabled(): boolean {
return this.props.status === UserStatus.DISABLED;
}

isSuspended(): boolean {
return this.props.status === UserStatus.SUSPENDED;
}

// =========================
// RBAC
// =========================

assignRole(role: UserRole): void {
const exists = this.props.roles.some(
(r) => r.getValue() === role.getValue(),
);

if (!exists) {
  this.props.roles.push(role);
  this.touch();
}

}

removeRole(role: UserRole): void {
this.props.roles = this.props.roles.filter(
(r) => r.getValue() !== role.getValue(),
);
this.touch();

}

hasRole(role: UserRole): boolean {
return this.props.roles.some(
(r) => r.getValue() === role.getValue(),
);
}

// =========================
// INTERNAL
// =========================

private touch(): void {
this.props.updatedAt = new Date();
}

// =========================
// SERIALIZATION
// =========================

toJSON() {
return {
id: this.id.getValue(),
email: this.email.getValue(),
name: this.name,
roles: this.roles.map((r) => r.getValue()),
status: this.status,
createdAt: this.createdAt,
updatedAt: this.updatedAt,
};
}
}

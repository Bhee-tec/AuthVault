export enum RoleType {
    USER = "USER",
    ADMIN = "ADMIN",
    SUPER_ADMIN = "SUPER_ADMIN",
  }
  
  export class UserRole {
    private constructor(private readonly value: RoleType) {}
  
    static create(role: RoleType) {
      return new UserRole(role);
    }
  
    getValue() {
      return this.value;
    }
  
    equals(role: UserRole) {
      return this.value === role.value;
    }
  }
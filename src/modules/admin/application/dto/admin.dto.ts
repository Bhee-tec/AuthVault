export interface SuspendUserDto {
  userId: string;
  reason?: string;
}

export interface ActivateUserDto {
  userId: string;
}

export interface DeleteUserDto {
  userId: string;
}

export interface RoleDto {
  userId: string;
  role: string;
}
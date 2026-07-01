export interface CreateRoleDto {
    name: string;
    description?: string;
    permissions: string[];
  }
  
  export interface AssignRoleDto {
    userId: string;
    roleId: string;
  }
  
  export interface CheckPermissionDto {
    userId: string;
    permission: string;
  }
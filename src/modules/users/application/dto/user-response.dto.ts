export interface UserResponseDTO {
    id: string;
    email: string;
    name: string;
    roles: string[];
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  }
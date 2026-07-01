export class PermissionEntity {
    constructor(
      public readonly id: string,
      public name: string,
      public description: string | null = null
    ) {}
  }
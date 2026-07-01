import { ActivityType } from "../enums/activity-type.enum.js";

export class UserActivityEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly type: ActivityType,
    public readonly metadata: Record<string, any>,
    public readonly createdAt: Date,
  ) {}
}
export type NotificationType = "EMAIL" | "SMS" | "PUSH" | "SECURITY_ALERT";
export type NotificationStatus = "PENDING" | "SENT" | "FAILED";

export interface NotificationProps {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  status: NotificationStatus;
  isRead: boolean;
  createdAt: Date;
}

export class Notification {
  constructor(private props: NotificationProps) {}

  static create(
    props: Omit<NotificationProps, "id" | "status" | "isRead" | "createdAt">
  ) {
    return new Notification({
      ...props,
      id: crypto.randomUUID(),
      status: "PENDING",
      isRead: false,
      createdAt: new Date(),
    });
  }

  markAsRead() {
    this.props.isRead = true;
  }

  toJSON() {
    return this.props;
  }
}
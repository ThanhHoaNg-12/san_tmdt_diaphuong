export interface INotification {
  id?: number;
  notificationDetail?: string | null;
  isSeen?: boolean | null;
}

export const defaultValue: Readonly<INotification> = {
  isSeen: false,
};

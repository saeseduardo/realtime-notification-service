import { NotificationChannel } from './notification-channel.enum';
declare class NotificationRecipientDto {
    userId: string;
    email?: string;
    pushToken?: string;
}
export declare class NotificationEventDto {
    eventId: string;
    type: string;
    title: string;
    message: string;
    channels: NotificationChannel[];
    recipient: NotificationRecipientDto;
    metadata?: Record<string, unknown>;
}
export {};

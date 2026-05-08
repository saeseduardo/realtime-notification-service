import { NotificationEventDto } from '../dto/notification-event.dto';
export declare class PushNotificationService {
    private readonly logger;
    send(event: NotificationEventDto): Promise<void>;
}

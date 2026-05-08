import { NotificationEventDto } from '../dto/notification-event.dto';
import { NotificationGateway } from '../notification.gateway';
export declare class WebSocketNotificationService {
    private readonly notificationGateway;
    constructor(notificationGateway: NotificationGateway);
    send(event: NotificationEventDto): Promise<void>;
}

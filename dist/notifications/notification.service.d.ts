import { NotificationEventDto } from './dto/notification-event.dto';
import { EmailNotificationService } from './providers/email-notification.service';
import { PushNotificationService } from './providers/push-notification.service';
import { WebSocketNotificationService } from './providers/websocket-notification.service';
export declare class NotificationService {
    private readonly webSocketNotificationService;
    private readonly emailNotificationService;
    private readonly pushNotificationService;
    private readonly logger;
    constructor(webSocketNotificationService: WebSocketNotificationService, emailNotificationService: EmailNotificationService, pushNotificationService: PushNotificationService);
    dispatch(event: NotificationEventDto): Promise<void>;
    private dispatchToChannel;
}

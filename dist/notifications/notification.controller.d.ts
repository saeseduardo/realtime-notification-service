import { NotificationEventDto } from './dto/notification-event.dto';
import { NotificationService } from './notification.service';
export declare class NotificationController {
    private readonly notificationService;
    constructor(notificationService: NotificationService);
    receiveWebhook(event: NotificationEventDto): Promise<{
        accepted: boolean;
    }>;
}

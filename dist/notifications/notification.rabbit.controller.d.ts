import { RmqContext } from '@nestjs/microservices';
import { NotificationEventDto } from './dto/notification-event.dto';
import { NotificationService } from './notification.service';
export declare class NotificationRabbitController {
    private readonly notificationService;
    private readonly logger;
    constructor(notificationService: NotificationService);
    handleNotificationCreated(event: NotificationEventDto, context: RmqContext): Promise<void>;
}

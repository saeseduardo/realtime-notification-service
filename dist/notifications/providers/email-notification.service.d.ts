import { ConfigService } from '@nestjs/config';
import { NotificationEventDto } from '../dto/notification-event.dto';
export declare class EmailNotificationService {
    private readonly configService;
    private readonly logger;
    constructor(configService: ConfigService);
    send(event: NotificationEventDto): Promise<void>;
}

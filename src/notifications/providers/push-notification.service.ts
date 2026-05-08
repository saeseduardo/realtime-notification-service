import { Injectable, Logger } from '@nestjs/common';
import { NotificationEventDto } from '../dto/notification-event.dto';

@Injectable()
export class PushNotificationService {
  private readonly logger = new Logger(PushNotificationService.name);

  async send(event: NotificationEventDto): Promise<void> {
    if (!event.recipient.pushToken) {
      this.logger.warn(`Skipping push notification for event ${event.eventId}: push token missing`);
      return;
    }

    this.logger.log(
      `Push notification queued for token ${event.recipient.pushToken.substring(0, 8)}*** and event ${event.eventId}`,
    );
  }
}

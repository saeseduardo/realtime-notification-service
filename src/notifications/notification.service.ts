import { Injectable, Logger } from '@nestjs/common';
import { NotificationChannel } from './dto/notification-channel.enum';
import { NotificationEventDto } from './dto/notification-event.dto';
import { EmailNotificationService } from './providers/email-notification.service';
import { PushNotificationService } from './providers/push-notification.service';
import { WebSocketNotificationService } from './providers/websocket-notification.service';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  constructor(
    private readonly webSocketNotificationService: WebSocketNotificationService,
    private readonly emailNotificationService: EmailNotificationService,
    private readonly pushNotificationService: PushNotificationService,
  ) {}

  async dispatch(event: NotificationEventDto): Promise<void> {
    this.logger.log(`Dispatching notification event ${event.eventId} to ${event.channels.join(',')}`);

    const tasks = event.channels.map((channel) => this.dispatchToChannel(channel, event));
    await Promise.allSettled(tasks).then((results) => {
      const rejected = results.filter((result) => result.status === 'rejected');

      if (rejected.length > 0) {
        this.logger.error(`${rejected.length} notification channel(s) failed for event ${event.eventId}`);
      }
    });
  }

  private async dispatchToChannel(
    channel: NotificationChannel,
    event: NotificationEventDto,
  ): Promise<void> {
    switch (channel) {
      case NotificationChannel.WebSocket:
        return this.webSocketNotificationService.send(event);
      case NotificationChannel.Email:
        return this.emailNotificationService.send(event);
      case NotificationChannel.Push:
        return this.pushNotificationService.send(event);
    }
  }
}

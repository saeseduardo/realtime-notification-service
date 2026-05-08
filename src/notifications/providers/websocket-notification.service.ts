import { Injectable } from '@nestjs/common';
import { NotificationEventDto } from '../dto/notification-event.dto';
import { NotificationGateway } from '../notification.gateway';

@Injectable()
export class WebSocketNotificationService {
  constructor(private readonly notificationGateway: NotificationGateway) {}

  async send(event: NotificationEventDto): Promise<void> {
    this.notificationGateway.emitToUser(event.recipient.userId, {
      eventId: event.eventId,
      type: event.type,
      title: event.title,
      message: event.message,
      metadata: event.metadata ?? {},
      deliveredAt: new Date().toISOString(),
    });
  }
}

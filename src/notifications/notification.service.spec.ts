import { jest } from '@jest/globals';
import { NotificationService } from './notification.service';
import { NotificationChannel } from './dto/notification-channel.enum';
import { NotificationEventDto } from './dto/notification-event.dto';
import { WebSocketNotificationService } from './providers/websocket-notification.service';
import { EmailNotificationService } from './providers/email-notification.service';
import { PushNotificationService } from './providers/push-notification.service';

describe('NotificationService', () => {
  it('dispatches notifications to all requested channels', async () => {
    const webSocketService = { send: jest.fn(async () => undefined) };
    const emailService = { send: jest.fn(async () => undefined) };
    const pushService = { send: jest.fn(async () => undefined) };
    const service = new NotificationService(
      webSocketService as unknown as WebSocketNotificationService,
      emailService as unknown as EmailNotificationService,
      pushService as unknown as PushNotificationService,
    );

    const event: NotificationEventDto = {
      eventId: '4b06b3bb-2d9a-4959-938e-2466e85654f2',
      type: 'invoice.paid',
      title: 'Invoice paid',
      message: 'Your invoice has been paid.',
      channels: [NotificationChannel.WebSocket, NotificationChannel.Email, NotificationChannel.Push],
      recipient: {
        userId: '2b9341bd-77a7-48c9-bd9a-83f9e61da1f0',
        email: 'user@example.com',
        pushToken: 'push-token-demo',
      },
    };

    await service.dispatch(event);

    expect(webSocketService.send).toHaveBeenCalledWith(event);
    expect(emailService.send).toHaveBeenCalledWith(event);
    expect(pushService.send).toHaveBeenCalledWith(event);
  });
});

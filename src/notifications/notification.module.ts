import { Module } from '@nestjs/common';
import { NotificationController } from './notification.controller';
import { NotificationGateway } from './notification.gateway';
import { NotificationRabbitController } from './notification.rabbit.controller';
import { NotificationService } from './notification.service';
import { EmailNotificationService } from './providers/email-notification.service';
import { PushNotificationService } from './providers/push-notification.service';
import { WebSocketNotificationService } from './providers/websocket-notification.service';
import { RedisIoAdapterService } from './redis-io-adapter.service';
import { HasAtLeastOneChannelConstraint } from './validators/has-at-least-one-channel.validator';

@Module({
  controllers: [NotificationController, NotificationRabbitController],
  providers: [
    NotificationGateway,
    NotificationService,
    EmailNotificationService,
    PushNotificationService,
    WebSocketNotificationService,
    RedisIoAdapterService,
    HasAtLeastOneChannelConstraint,
  ],
})
export class NotificationModule {}

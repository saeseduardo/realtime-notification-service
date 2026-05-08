import { Controller, Logger, UsePipes, ValidationPipe } from '@nestjs/common';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';
import { NotificationEventDto } from './dto/notification-event.dto';
import { NotificationService } from './notification.service';

@Controller()
export class NotificationRabbitController {
  private readonly logger = new Logger(NotificationRabbitController.name);

  constructor(private readonly notificationService: NotificationService) {}

  @EventPattern('notification.created')
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))
  async handleNotificationCreated(
    @Payload() event: NotificationEventDto,
    @Ctx() context: RmqContext,
  ): Promise<void> {
    const channel = context.getChannelRef();
    const originalMessage = context.getMessage();

    try {
      await this.notificationService.dispatch(event);
      channel.ack(originalMessage);
    } catch (error) {
      this.logger.error('Failed to process RabbitMQ notification event', error as Error);
      channel.nack(originalMessage, false, false);
    }
  }
}

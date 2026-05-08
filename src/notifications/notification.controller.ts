import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { NotificationEventDto } from './dto/notification-event.dto';
import { NotificationService } from './notification.service';

@Controller('webhooks/notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post()
  @HttpCode(HttpStatus.ACCEPTED)
  async receiveWebhook(@Body() event: NotificationEventDto): Promise<{ accepted: boolean }> {
    await this.notificationService.dispatch(event);
    return { accepted: true };
  }
}

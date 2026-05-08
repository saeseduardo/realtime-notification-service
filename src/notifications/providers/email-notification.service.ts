import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';
import { NotificationEventDto } from '../dto/notification-event.dto';

@Injectable()
export class EmailNotificationService {
  private readonly logger = new Logger(EmailNotificationService.name);

  constructor(private readonly configService: ConfigService) {}

  async send(event: NotificationEventDto): Promise<void> {
    if (!event.recipient.email) {
      this.logger.warn(`Skipping email notification for event ${event.eventId}: recipient email missing`);
      return;
    }

    const transport = nodemailer.createTransport({
      host: this.configService.get<string>('SMTP_HOST', 'mailhog'),
      port: this.configService.get<number>('SMTP_PORT', 1025),
      secure: false,
    });

    await transport.sendMail({
      from: this.configService.get<string>('SMTP_FROM', 'notifications@example.com'),
      to: event.recipient.email,
      subject: event.title,
      text: event.message,
    });

    this.logger.log(`Email notification sent for event ${event.eventId}`);
  }
}

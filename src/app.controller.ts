import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getInfo(): {
    service: string;
    status: string;
    endpoints: Record<string, string>;
  } {
    return {
      service: 'Realtime Notification Service',
      status: 'running',
      endpoints: {
        health: 'GET /health',
        webhook: 'POST /webhooks/notifications',
        websocket: 'ws://localhost:3000/notifications',
        rabbitmqManagement: 'http://localhost:15672',
        mailhog: 'http://localhost:8025',
      },
    };
  }
}

import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const config = app.get(ConfigService);
  const logger = new Logger('Bootstrap');

  app.enableCors({ origin: config.get<string>('CORS_ORIGIN', '*') });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [config.getOrThrow<string>('RABBITMQ_URL')],
      queue: config.get<string>('RABBITMQ_QUEUE', 'notifications.events'),
      queueOptions: { durable: true },
    },
  });

  await app.startAllMicroservices();
  await app.listen(config.get<number>('PORT', 3000));

  logger.log(`HTTP/WebSocket server running on port ${config.get<number>('PORT', 3000)}`);
  logger.log(`RabbitMQ consumer listening on ${config.get<string>('RABBITMQ_QUEUE')}`);
}

void bootstrap();

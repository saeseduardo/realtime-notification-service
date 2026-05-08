import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createAdapter } from '@socket.io/redis-adapter';
import Redis from 'ioredis';
import { Namespace, Server } from 'socket.io';

@Injectable()
export class RedisIoAdapterService implements OnModuleDestroy {
  private readonly logger = new Logger(RedisIoAdapterService.name);
  private pubClient?: Redis;
  private subClient?: Redis;

  constructor(private readonly configService: ConfigService) {}

  async attach(server: Server | Namespace): Promise<void> {
    const redisUrl = this.configService.getOrThrow<string>('REDIS_URL');
    this.pubClient = new Redis(redisUrl, {
      lazyConnect: true,
      maxRetriesPerRequest: 3,
      retryStrategy: (times) => Math.min(times * 200, 2000),
    });
    this.subClient = this.pubClient.duplicate();

    this.pubClient.on('error', (error) => this.logger.warn(`Redis pub client error: ${error.message}`));
    this.subClient.on('error', (error) => this.logger.warn(`Redis sub client error: ${error.message}`));

    try {
      await Promise.all([this.pubClient.connect(), this.subClient.connect()]);
      const ioServer = this.resolveServer(server);
      ioServer.adapter(createAdapter(this.pubClient, this.subClient));
      this.logger.log('Socket.io Redis adapter attached for horizontal WebSocket scaling');
    } catch (error) {
      this.logger.warn(
        `Socket.io Redis adapter was not attached. WebSockets will run in single-instance mode. Reason: ${
          error instanceof Error ? error.message : 'unknown error'
        }`,
      );
    }
  }

  async onModuleDestroy(): Promise<void> {
    await Promise.all([this.pubClient?.quit(), this.subClient?.quit()]);
  }

  private resolveServer(server: Server | Namespace): Server {
    return typeof (server as Server).adapter === 'function' ? (server as Server) : (server as Namespace).server;
  }
}

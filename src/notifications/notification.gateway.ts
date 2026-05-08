import { Logger } from '@nestjs/common';
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { RedisIoAdapterService } from './redis-io-adapter.service';

@WebSocketGateway({ namespace: 'notifications', cors: { origin: '*' } })
export class NotificationGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private readonly logger = new Logger(NotificationGateway.name);

  constructor(private readonly redisIoAdapterService: RedisIoAdapterService) {}

  async afterInit(server: Server): Promise<void> {
    await this.redisIoAdapterService.attach(server);
  }

  handleConnection(client: Socket): void {
    this.logger.log(`WebSocket client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket): void {
    this.logger.log(`WebSocket client disconnected: ${client.id}`);
  }

  @SubscribeMessage('subscribe')
  subscribeToUserRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { userId: string },
  ): { subscribed: boolean; room: string } {
    const room = this.userRoom(payload.userId);
    void client.join(room);
    return { subscribed: true, room };
  }

  emitToUser(userId: string, event: unknown): void {
    this.server.to(this.userRoom(userId)).emit('notification', event);
  }

  private userRoom(userId: string): string {
    return `user:${userId}`;
  }
}

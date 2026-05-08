import { OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { RedisIoAdapterService } from './redis-io-adapter.service';
export declare class NotificationGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
    private readonly redisIoAdapterService;
    server: Server;
    private readonly logger;
    constructor(redisIoAdapterService: RedisIoAdapterService);
    afterInit(server: Server): Promise<void>;
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    subscribeToUserRoom(client: Socket, payload: {
        userId: string;
    }): {
        subscribed: boolean;
        room: string;
    };
    emitToUser(userId: string, event: unknown): void;
    private userRoom;
}

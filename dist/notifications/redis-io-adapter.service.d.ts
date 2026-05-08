import { OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Namespace, Server } from 'socket.io';
export declare class RedisIoAdapterService implements OnModuleDestroy {
    private readonly configService;
    private readonly logger;
    private pubClient?;
    private subClient?;
    constructor(configService: ConfigService);
    attach(server: Server | Namespace): Promise<void>;
    onModuleDestroy(): Promise<void>;
    private resolveServer;
}

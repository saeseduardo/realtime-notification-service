"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var RedisIoAdapterService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisIoAdapterService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const redis_adapter_1 = require("@socket.io/redis-adapter");
const ioredis_1 = require("ioredis");
let RedisIoAdapterService = RedisIoAdapterService_1 = class RedisIoAdapterService {
    constructor(configService) {
        this.configService = configService;
        this.logger = new common_1.Logger(RedisIoAdapterService_1.name);
    }
    async attach(server) {
        const redisUrl = this.configService.getOrThrow('REDIS_URL');
        this.pubClient = new ioredis_1.default(redisUrl, {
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
            ioServer.adapter((0, redis_adapter_1.createAdapter)(this.pubClient, this.subClient));
            this.logger.log('Socket.io Redis adapter attached for horizontal WebSocket scaling');
        }
        catch (error) {
            this.logger.warn(`Socket.io Redis adapter was not attached. WebSockets will run in single-instance mode. Reason: ${error instanceof Error ? error.message : 'unknown error'}`);
        }
    }
    async onModuleDestroy() {
        await Promise.all([this.pubClient?.quit(), this.subClient?.quit()]);
    }
    resolveServer(server) {
        return typeof server.adapter === 'function' ? server : server.server;
    }
};
exports.RedisIoAdapterService = RedisIoAdapterService;
exports.RedisIoAdapterService = RedisIoAdapterService = RedisIoAdapterService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], RedisIoAdapterService);
//# sourceMappingURL=redis-io-adapter.service.js.map
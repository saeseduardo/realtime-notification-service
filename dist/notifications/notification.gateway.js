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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var NotificationGateway_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationGateway = void 0;
const common_1 = require("@nestjs/common");
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const redis_io_adapter_service_1 = require("./redis-io-adapter.service");
let NotificationGateway = NotificationGateway_1 = class NotificationGateway {
    constructor(redisIoAdapterService) {
        this.redisIoAdapterService = redisIoAdapterService;
        this.logger = new common_1.Logger(NotificationGateway_1.name);
    }
    async afterInit(server) {
        await this.redisIoAdapterService.attach(server);
    }
    handleConnection(client) {
        this.logger.log(`WebSocket client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        this.logger.log(`WebSocket client disconnected: ${client.id}`);
    }
    subscribeToUserRoom(client, payload) {
        const room = this.userRoom(payload.userId);
        void client.join(room);
        return { subscribed: true, room };
    }
    emitToUser(userId, event) {
        this.server.to(this.userRoom(userId)).emit('notification', event);
    }
    userRoom(userId) {
        return `user:${userId}`;
    }
};
exports.NotificationGateway = NotificationGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], NotificationGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('subscribe'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Object)
], NotificationGateway.prototype, "subscribeToUserRoom", null);
exports.NotificationGateway = NotificationGateway = NotificationGateway_1 = __decorate([
    (0, websockets_1.WebSocketGateway)({ namespace: 'notifications', cors: { origin: '*' } }),
    __metadata("design:paramtypes", [redis_io_adapter_service_1.RedisIoAdapterService])
], NotificationGateway);
//# sourceMappingURL=notification.gateway.js.map
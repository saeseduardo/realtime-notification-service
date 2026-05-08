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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebSocketNotificationService = void 0;
const common_1 = require("@nestjs/common");
const notification_gateway_1 = require("../notification.gateway");
let WebSocketNotificationService = class WebSocketNotificationService {
    constructor(notificationGateway) {
        this.notificationGateway = notificationGateway;
    }
    async send(event) {
        this.notificationGateway.emitToUser(event.recipient.userId, {
            eventId: event.eventId,
            type: event.type,
            title: event.title,
            message: event.message,
            metadata: event.metadata ?? {},
            deliveredAt: new Date().toISOString(),
        });
    }
};
exports.WebSocketNotificationService = WebSocketNotificationService;
exports.WebSocketNotificationService = WebSocketNotificationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [notification_gateway_1.NotificationGateway])
], WebSocketNotificationService);
//# sourceMappingURL=websocket-notification.service.js.map
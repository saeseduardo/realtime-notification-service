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
var NotificationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const common_1 = require("@nestjs/common");
const notification_channel_enum_1 = require("./dto/notification-channel.enum");
const email_notification_service_1 = require("./providers/email-notification.service");
const push_notification_service_1 = require("./providers/push-notification.service");
const websocket_notification_service_1 = require("./providers/websocket-notification.service");
let NotificationService = NotificationService_1 = class NotificationService {
    constructor(webSocketNotificationService, emailNotificationService, pushNotificationService) {
        this.webSocketNotificationService = webSocketNotificationService;
        this.emailNotificationService = emailNotificationService;
        this.pushNotificationService = pushNotificationService;
        this.logger = new common_1.Logger(NotificationService_1.name);
    }
    async dispatch(event) {
        this.logger.log(`Dispatching notification event ${event.eventId} to ${event.channels.join(',')}`);
        const tasks = event.channels.map((channel) => this.dispatchToChannel(channel, event));
        await Promise.allSettled(tasks).then((results) => {
            const rejected = results.filter((result) => result.status === 'rejected');
            if (rejected.length > 0) {
                this.logger.error(`${rejected.length} notification channel(s) failed for event ${event.eventId}`);
            }
        });
    }
    async dispatchToChannel(channel, event) {
        switch (channel) {
            case notification_channel_enum_1.NotificationChannel.WebSocket:
                return this.webSocketNotificationService.send(event);
            case notification_channel_enum_1.NotificationChannel.Email:
                return this.emailNotificationService.send(event);
            case notification_channel_enum_1.NotificationChannel.Push:
                return this.pushNotificationService.send(event);
        }
    }
};
exports.NotificationService = NotificationService;
exports.NotificationService = NotificationService = NotificationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [websocket_notification_service_1.WebSocketNotificationService,
        email_notification_service_1.EmailNotificationService,
        push_notification_service_1.PushNotificationService])
], NotificationService);
//# sourceMappingURL=notification.service.js.map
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
var EmailNotificationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailNotificationService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nodemailer_1 = require("nodemailer");
let EmailNotificationService = EmailNotificationService_1 = class EmailNotificationService {
    constructor(configService) {
        this.configService = configService;
        this.logger = new common_1.Logger(EmailNotificationService_1.name);
    }
    async send(event) {
        if (!event.recipient.email) {
            this.logger.warn(`Skipping email notification for event ${event.eventId}: recipient email missing`);
            return;
        }
        const transport = nodemailer_1.default.createTransport({
            host: this.configService.get('SMTP_HOST', 'mailhog'),
            port: this.configService.get('SMTP_PORT', 1025),
            secure: false,
        });
        await transport.sendMail({
            from: this.configService.get('SMTP_FROM', 'notifications@example.com'),
            to: event.recipient.email,
            subject: event.title,
            text: event.message,
        });
        this.logger.log(`Email notification sent for event ${event.eventId}`);
    }
};
exports.EmailNotificationService = EmailNotificationService;
exports.EmailNotificationService = EmailNotificationService = EmailNotificationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], EmailNotificationService);
//# sourceMappingURL=email-notification.service.js.map
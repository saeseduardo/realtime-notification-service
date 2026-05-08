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
exports.NotificationEventDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const has_at_least_one_channel_validator_1 = require("../validators/has-at-least-one-channel.validator");
const notification_channel_enum_1 = require("./notification-channel.enum");
class NotificationRecipientDto {
}
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], NotificationRecipientDto.prototype, "userId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((recipient) => Boolean(recipient.email)),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], NotificationRecipientDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((recipient) => Boolean(recipient.pushToken)),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(256),
    __metadata("design:type", String)
], NotificationRecipientDto.prototype, "pushToken", void 0);
class NotificationEventDto {
}
exports.NotificationEventDto = NotificationEventDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], NotificationEventDto.prototype, "eventId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], NotificationEventDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], NotificationEventDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], NotificationEventDto.prototype, "message", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayNotEmpty)(),
    (0, class_validator_1.IsEnum)(notification_channel_enum_1.NotificationChannel, { each: true }),
    (0, has_at_least_one_channel_validator_1.HasAtLeastOneChannel)(),
    __metadata("design:type", Array)
], NotificationEventDto.prototype, "channels", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NotificationRecipientDto),
    __metadata("design:type", NotificationRecipientDto)
], NotificationEventDto.prototype, "recipient", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], NotificationEventDto.prototype, "metadata", void 0);
//# sourceMappingURL=notification-event.dto.js.map
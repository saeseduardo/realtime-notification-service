"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HasAtLeastOneChannelConstraint = void 0;
exports.HasAtLeastOneChannel = HasAtLeastOneChannel;
const class_validator_1 = require("class-validator");
const notification_channel_enum_1 = require("../dto/notification-channel.enum");
let HasAtLeastOneChannelConstraint = class HasAtLeastOneChannelConstraint {
    validate(value) {
        return (Array.isArray(value) &&
            value.length > 0 &&
            value.every((channel) => Object.values(notification_channel_enum_1.NotificationChannel).includes(channel)));
    }
    defaultMessage(args) {
        return `${args.property} must contain at least one supported notification channel`;
    }
};
exports.HasAtLeastOneChannelConstraint = HasAtLeastOneChannelConstraint;
exports.HasAtLeastOneChannelConstraint = HasAtLeastOneChannelConstraint = __decorate([
    (0, class_validator_1.ValidatorConstraint)({ async: false })
], HasAtLeastOneChannelConstraint);
function HasAtLeastOneChannel(validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            target: object.constructor,
            propertyName,
            options: validationOptions,
            constraints: [],
            validator: HasAtLeastOneChannelConstraint,
        });
    };
}
//# sourceMappingURL=has-at-least-one-channel.validator.js.map
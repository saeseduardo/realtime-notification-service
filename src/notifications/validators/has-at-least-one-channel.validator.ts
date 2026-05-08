import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { NotificationChannel } from '../dto/notification-channel.enum';

@ValidatorConstraint({ async: false })
export class HasAtLeastOneChannelConstraint implements ValidatorConstraintInterface {
  validate(value: unknown): boolean {
    return (
      Array.isArray(value) &&
      value.length > 0 &&
      value.every((channel) => Object.values(NotificationChannel).includes(channel))
    );
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} must contain at least one supported notification channel`;
  }
}

export function HasAtLeastOneChannel(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string): void {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: HasAtLeastOneChannelConstraint,
    });
  };
}

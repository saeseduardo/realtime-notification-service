import { ValidationArguments, ValidationOptions, ValidatorConstraintInterface } from 'class-validator';
export declare class HasAtLeastOneChannelConstraint implements ValidatorConstraintInterface {
    validate(value: unknown): boolean;
    defaultMessage(args: ValidationArguments): string;
}
export declare function HasAtLeastOneChannel(validationOptions?: ValidationOptions): (object: object, propertyName: string) => void;

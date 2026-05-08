import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsEmail,
  IsEnum,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { HasAtLeastOneChannel } from '../validators/has-at-least-one-channel.validator';
import { NotificationChannel } from './notification-channel.enum';

class NotificationRecipientDto {
  @IsUUID()
  userId!: string;

  @ValidateIf((recipient: NotificationRecipientDto) => Boolean(recipient.email))
  @IsEmail()
  email?: string;

  @ValidateIf((recipient: NotificationRecipientDto) => Boolean(recipient.pushToken))
  @IsString()
  @MaxLength(256)
  pushToken?: string;
}

export class NotificationEventDto {
  @IsUUID()
  eventId!: string;

  @IsString()
  @MaxLength(80)
  type!: string;

  @IsString()
  @MaxLength(120)
  title!: string;

  @IsString()
  @MaxLength(1000)
  message!: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(NotificationChannel, { each: true })
  @HasAtLeastOneChannel()
  channels!: NotificationChannel[];

  @ValidateNested()
  @Type(() => NotificationRecipientDto)
  recipient!: NotificationRecipientDto;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}

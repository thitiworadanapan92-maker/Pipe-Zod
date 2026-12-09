import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';
import type { RoomCode } from '../bookings.data.js';

export const ROOM_CODES = ['R301', 'R302', 'R401', 'R402'] as const;

function IsValidCalendarDate(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isValidCalendarDate',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: unknown) {
          if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
            return false;
          }
          const [y, m, d] = value.split('-').map(Number);
          const dateObj = new Date(Date.UTC(y, m - 1, d));
          return (
            dateObj.getUTCFullYear() === y &&
            dateObj.getUTCMonth() === m - 1 &&
            dateObj.getUTCDate() === d
          );
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} must be a valid date in YYYY-MM-DD format`;
        },
      },
    });
  };
}

export class CreateBookingDto {
  @IsString()
  @IsIn(ROOM_CODES)
  room: RoomCode;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  bookedBy: string;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'date must be in YYYY-MM-DD format',
  })
  @IsValidCalendarDate()
  date: string;

  @IsInt()
  @Min(8)
  @Max(18)
  startHour: number;

  @IsInt()
  @Min(1)
  @Max(4)
  hours: number;
}
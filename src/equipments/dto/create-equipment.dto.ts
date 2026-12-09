import { IsIn, IsInt, IsNotEmpty, IsString, Max, MaxLength, Min } from 'class-validator';
import type { EquipmentStatus, EquipmentType } from '../equipments.data.js';

export const EQUIPMENT_TYPES = ['camera', 'laptop', 'sensor', 'projector'] as const;
export const EQUIPMENT_STATUSES = ['available', 'borrowed', 'repair'] as const;

export class CreateEquipmentDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name: string;

  @IsString()
  @IsIn(EQUIPMENT_TYPES)
  type: EquipmentType;

  @IsString()
  @IsIn(EQUIPMENT_STATUSES)
  status: EquipmentStatus;

  @IsInt()
  @Min(0)
  @Max(5000)
  pricePerDay: number;

  @IsInt()
  @Min(2550)
  @Max(2569)
  year: number;
}
import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import type { MenuCategory } from '../menus.data.js';

export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;

export class CreateMenuDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  shop: string;

  @IsString()
  @IsIn(MENU_CATEGORIES)
  category: MenuCategory;

  @IsInt()
  @Min(10)
  @Max(500)
  price: number;

  @IsInt()
  @Min(0)
  @Max(5)
  spicyLevel: number;
}
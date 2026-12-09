import { IsIn, IsInt, IsNotEmpty, IsString, Max, MaxLength, Min } from 'class-validator';

const BOOK_CATEGORIES = [
  'hardware',
  'system',
  'programming',
  'database',
  'network',
  'security',
  'ai',
] as const;

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  author: string;

  @IsString()
  @IsIn(BOOK_CATEGORIES)
  category: string;

  @IsInt()
  @Min(0)
  @Max(10000)
  price: number;

  @IsInt()
  @Min(2500)
  @Max(2569)
  year: number;
}
import { IsString, IsInt, IsOptional, Min, Matches } from 'class-validator';

export class CreateExpenseDto {
  @IsString()
  id: string;

  @IsInt()
  @Min(0)
  amount: number;

  @IsString()
  category: string;

  @IsOptional()
  @IsString()
  note?: string;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  date: string;

  @IsOptional()
  @IsString()
  photoUri?: string;

  @IsString()
  createdAt: string;

  @IsOptional()
  @IsString()
  mood?: string;
}

export class UpdateExpenseDto {
  @IsOptional()
  @IsInt()
  @Min(0)
  amount?: number;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsString()
  note?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  date?: string;

  @IsOptional()
  @IsString()
  photoUri?: string;

  @IsOptional()
  @IsString()
  mood?: string;
}

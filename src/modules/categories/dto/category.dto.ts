import { IsString, IsInt, IsIn, IsOptional, Min } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  id: string;

  @IsString()
  key: string;

  @IsOptional()
  @IsIn(['default', 'custom'])
  kind?: string;

  @IsString()
  emoji: string;

  @IsString()
  color: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}

import { IsString, IsInt, IsArray, ValidateNested, Matches, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CategoryBudgetDto {
  @IsString()
  category: string;

  @IsInt()
  @Min(0)
  capCents: number;
}

export class CreateBudgetDto {
  @IsString()
  @Matches(/^\d{4}-\d{2}$/)
  month: string;

  @IsInt()
  @Min(0)
  totalCap: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CategoryBudgetDto)
  categories: CategoryBudgetDto[];
}

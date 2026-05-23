import { Controller, Get, Post, Put, Param, Body } from '@nestjs/common';
import { BudgetsService } from './budgets.service';
import { CreateBudgetDto } from './dto/budget.dto';

@Controller('budgets')
export class BudgetsController {
  constructor(private readonly service: BudgetsService) {}

  @Get()
  findAll() { return this.service.findAll(); }

  @Get(':month')
  findOne(@Param('month') month: string) { return this.service.findOne(month); }

  @Post()
  create(@Body() dto: CreateBudgetDto) { return this.service.create(dto); }

  @Put(':month')
  update(@Param('month') month: string, @Body() dto: CreateBudgetDto) {
    return this.service.update(month, dto);
  }
}

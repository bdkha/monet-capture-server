import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateBudgetDto } from './dto/budget.dto';

@Injectable()
export class BudgetsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const budgets = await this.prisma.budget.findMany({ orderBy: { month: 'desc' } });
    return budgets.map(b => ({ ...b, categories: JSON.parse(b.categories) }));
  }

  async findOne(month: string) {
    const b = await this.prisma.budget.findUnique({ where: { month } });
    if (!b) throw new NotFoundException();
    return { ...b, categories: JSON.parse(b.categories) };
  }

  create(dto: CreateBudgetDto) {
    return this.prisma.budget.create({
      data: {
        month: dto.month,
        totalCap: dto.totalCap,
        categories: JSON.stringify(dto.categories),
      },
    }).then(b => ({ ...b, categories: JSON.parse(b.categories) }));
  }

  async update(month: string, dto: CreateBudgetDto) {
    await this.findOne(month);
    const b = await this.prisma.budget.update({
      where: { month },
      data: {
        totalCap: dto.totalCap,
        categories: JSON.stringify(dto.categories),
      },
    });
    return { ...b, categories: JSON.parse(b.categories) };
  }
}

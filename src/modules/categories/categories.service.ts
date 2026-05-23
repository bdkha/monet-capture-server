import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCategoryDto } from './dto/category.dto';

const DEFAULT_CATEGORIES = [
  { id: 'default-cafe',          key: 'cafe',          kind: 'default', emoji: '☕', color: '#A87248', sortOrder: 0 },
  { id: 'default-food',          key: 'food',          kind: 'default', emoji: '🍜', color: '#D86B2C', sortOrder: 1 },
  { id: 'default-shopping',      key: 'shopping',      kind: 'default', emoji: '🛍', color: '#B6498F', sortOrder: 2 },
  { id: 'default-transport',     key: 'transport',     kind: 'default', emoji: '🚖', color: '#4A78C8', sortOrder: 3 },
  { id: 'default-entertainment', key: 'entertainment', kind: 'default', emoji: '🎉', color: '#8854B0', sortOrder: 4 },
  { id: 'default-home',          key: 'home',          kind: 'default', emoji: '🏠', color: '#2F8769', sortOrder: 5 },
];

@Injectable()
export class CategoriesService implements OnModuleInit {
  constructor(private readonly prisma: PrismaService) {}

  async onModuleInit() {
    const count = await this.prisma.category.count();
    if (count === 0) {
      await this.prisma.category.createMany({ data: DEFAULT_CATEGORIES });
    }
  }

  findAll() {
    return this.prisma.category.findMany({ orderBy: { sortOrder: 'asc' } });
  }

  async findOne(id: string) {
    const cat = await this.prisma.category.findUnique({ where: { id } });
    if (!cat) throw new NotFoundException();
    return cat;
  }

  create(dto: CreateCategoryDto) {
    return this.prisma.category.create({ data: dto });
  }

  async update(id: string, dto: Partial<CreateCategoryDto>) {
    await this.findOne(id);
    return this.prisma.category.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.category.delete({ where: { id } });
  }
}

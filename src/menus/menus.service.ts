import { Injectable, NotFoundException } from '@nestjs/common';
import { menus } from './menus.data.js';
import type { Menu } from './menus.data.js';
import type { CreateMenuDto, UpdateMenuDto } from './schemas/menu.schema.js';

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];

  findAll(
    filters: { category?: string; maxPrice?: number },
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter((m) => {
      if (filters.category && m.category !== filters.category) {
        return false;
      }
      if (filters.maxPrice !== undefined && m.price > filters.maxPrice) {
        return false;
      }
      return true;
    });

    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  findOne(id: number): Menu {
    const menu = this.items.find((m) => m.id === id);
    if (!menu) {
      throw new NotFoundException(`Menu with id ${id} not found`);
    }
    return menu;
  }

  create(dto: CreateMenuDto): Menu {
    const nextId =
      this.items.length > 0
        ? Math.max(...this.items.map((item) => item.id)) + 1
        : 1;
    const newMenu: Menu = {
      id: nextId,
      ...dto,
    };
    this.items.push(newMenu);
    return newMenu;
  }

  update(id: number, dto: UpdateMenuDto): Menu {
    const menu = this.findOne(id);
    Object.assign(menu, dto);
    return menu;
  }

  remove(id: number): void {
    const menu = this.findOne(id);
    this.items.splice(this.items.indexOf(menu), 1);
  }
}
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { equipments } from './equipments.data.js';
import type { Equipment } from './equipments.data.js';
import {
  EQUIPMENT_STATUSES,
  EQUIPMENT_TYPES,
} from './dto/create-equipment.dto.js';
import type { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import type { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];

  findAll(
    filters: { type?: string; status?: string },
    page: number,
    limit: number,
  ) {
    if (
      filters.type !== undefined &&
      !EQUIPMENT_TYPES.includes(filters.type as (typeof EQUIPMENT_TYPES)[number])
    ) {
      throw new BadRequestException(
        `Invalid type. Allowed values: ${EQUIPMENT_TYPES.join(', ')}`,
      );
    }

    if (
      filters.status !== undefined &&
      !EQUIPMENT_STATUSES.includes(
        filters.status as (typeof EQUIPMENT_STATUSES)[number],
      )
    ) {
      throw new BadRequestException(
        `Invalid status. Allowed values: ${EQUIPMENT_STATUSES.join(', ')}`,
      );
    }

    const filtered = this.items.filter((item) => {
      if (filters.type !== undefined && item.type !== filters.type) {
        return false;
      }
      if (filters.status !== undefined && item.status !== filters.status) {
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

  search(q: string): Equipment[] {
    const keyword = q.trim().toLowerCase();
    if (!keyword) {
      return [...this.items];
    }
    return this.items.filter((item) =>
      item.name.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Equipment {
    const item = this.items.find((eq) => eq.id === id);
    if (!item) {
      throw new NotFoundException(`Equipment with id ${id} not found`);
    }
    return item;
  }

  create(dto: CreateEquipmentDto): Equipment {
    const nextId =
      this.items.length > 0
        ? Math.max(...this.items.map((eq) => eq.id)) + 1
        : 1;
    const created: Equipment = {
      id: nextId,
      ...dto,
    };
    this.items.push(created);
    return created;
  }

  update(id: number, dto: UpdateEquipmentDto): Equipment {
    const item = this.findOne(id);
    Object.assign(item, dto);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
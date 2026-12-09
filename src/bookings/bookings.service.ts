import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { bookings } from './bookings.data.js';
import type { Booking } from './bookings.data.js';
import type { CreateBookingDto } from './dto/create-booking.dto.js';
import type { UpdateBookingDto } from './dto/update-booking.dto.js';

function isValidDateString(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  const dateObj = new Date(Date.UTC(y, m - 1, d));
  return (
    dateObj.getUTCFullYear() === y &&
    dateObj.getUTCMonth() === m - 1 &&
    dateObj.getUTCDate() === d
  );
}

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];

  findAll(
    filters: { room?: string; date?: string; startHour?: string },
    page: number,
    limit: number,
  ) {
    if (filters.date !== undefined && !isValidDateString(filters.date.trim())) {
      throw new BadRequestException('date must be a valid date in YYYY-MM-DD format');
    }

    let parsedStartHour: number | undefined;
    if (filters.startHour !== undefined) {
      const trimmed = filters.startHour.trim();
      const isIntegerString = /^-?\d+$/.test(trimmed);
      const value = Number(trimmed);
      if (
        !isIntegerString ||
        !Number.isInteger(value) ||
        value < 8 ||
        value > 18
      ) {
        throw new BadRequestException(
          'startHour must be an integer between 8 and 18',
        );
      }
      parsedStartHour = value;
    }

    const filtered = this.items.filter((item) => {
      if (filters.room !== undefined && filters.room.trim() !== '') {
        if (
          item.room.trim().toUpperCase() !== filters.room.trim().toUpperCase()
        ) {
          return false;
        }
      }
      if (filters.date !== undefined && filters.date.trim() !== '') {
        if (item.date !== filters.date.trim()) {
          return false;
        }
      }
      if (parsedStartHour !== undefined && item.startHour !== parsedStartHour) {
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

  search(q: string): Booking[] {
    const keyword = q.trim().toLowerCase();
    if (!keyword) {
      return [...this.items];
    }
    return this.items.filter((item) =>
      item.bookedBy.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Booking {
    const item = this.items.find((b) => b.id === id);
    if (!item) {
      throw new NotFoundException(`Booking with id ${id} not found`);
    }
    return item;
  }

  create(dto: CreateBookingDto): Booking {
    const nextId =
      this.items.length > 0
        ? Math.max(...this.items.map((b) => b.id)) + 1
        : 1;
    const created: Booking = {
      id: nextId,
      ...dto,
    };
    this.items.push(created);
    return created;
  }

  update(id: number, dto: UpdateBookingDto): Booking {
    const item = this.findOne(id);
    Object.assign(item, dto);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
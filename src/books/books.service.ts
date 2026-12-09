import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { books } from './books.data.js';
import type { Book } from './books.data.js';
import type { CreateBookDto } from './dto/create-book.dto.js';
import type { UpdateBookDto } from './dto/update-book.dto.js';

const ALLOWED_CATEGORIES = [
  'hardware',
  'system',
  'programming',
  'database',
  'network',
  'security',
  'ai',
] as const;

@Injectable()
export class BooksService {
  private items: Book[] = [...books];

  findAll(
    filters: { category?: string; maxPrice?: number },
    page: number,
    limit: number,
  ) {
    if (
      filters.category !== undefined &&
      !ALLOWED_CATEGORIES.includes(
        filters.category as (typeof ALLOWED_CATEGORIES)[number],
      )
    ) {
      throw new BadRequestException('Invalid category filter');
    }

    if (
      filters.maxPrice !== undefined &&
      (!Number.isInteger(filters.maxPrice) || filters.maxPrice < 0)
    ) {
      throw new BadRequestException('maxPrice must be a non-negative integer');
    }

    const filtered = this.items.filter((b) => {
      if (filters.category && b.category !== filters.category) {
        return false;
      }
      if (filters.maxPrice !== undefined && b.price > filters.maxPrice) {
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

  search(q: string): Book[] {
    const keyword = q.trim().toLowerCase();
    if (!keyword) {
      return [...this.items];
    }
    return this.items.filter(
      (b) =>
        b.title.toLowerCase().includes(keyword) ||
        b.author.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Book {
    const book = this.items.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    return book;
  }

  create(dto: CreateBookDto): Book {
    const nextId =
      this.items.length > 0
        ? Math.max(...this.items.map((item) => item.id)) + 1
        : 1;
    const newBook: Book = {
      id: nextId,
      ...dto,
    };
    this.items.push(newBook);
    return newBook;
  }

  update(id: number, dto: UpdateBookDto): Book {
    const book = this.findOne(id);
    Object.assign(book, dto);
    return book;
  }

  remove(id: number): void {
    const book = this.findOne(id);
    this.items.splice(this.items.indexOf(book), 1);
  }
}
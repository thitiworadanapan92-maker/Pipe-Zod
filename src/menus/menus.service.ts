//menus.service.ts ทำหน้าที่เป็น Service ชั้นประมวลผลหลักและจัดการข้อมูลเมนูอาหาร 
// ที่ถูกเรียกใช้งานต่อจาก MenusController
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { menus } from './menus.data.js';
import type { Menu } from './menus.data.js';
import type { CreateMenuDto } from './dto/create-menu.dto.js';
import type { UpdateMenuDto } from './dto/update-menu.dto.js';

// ทำเครื่องหมายให้คลาสนี้เป็น Provider ของ NestJS เพื่อให้ Controller หรือ Service อื่น inject ไปใช้ได้
@Injectable()
export class MenusService {
  // คัดลอกข้อมูลตั้งต้นมาเก็บในหน่วยความจำ (in-memory) เพื่อไม่ให้กระทบ array ต้นฉบับโดยตรง
  private items: Menu[] = [...menus];

  // ดึงรายการเมนูแบบกรองตามร้าน/ราคาสูงสุด และแบ่งหน้า (Pagination)
  findAll(
    filters: { shop?: string; maxPrice?: string },
    page: number,
    limit: number,
  ) {
    let parsedMaxPrice: number | undefined;

    // ตรวจสอบและแปลงค่า maxPrice เฉพาะเมื่อมีการส่งพารามิเตอร์นี้มา
    if (filters.maxPrice !== undefined) {
      const trimmed = filters.maxPrice.trim();
      // ตรวจรูปแบบว่าเป็นเลขจำนวนเต็ม (อาจมีเครื่องหมายลบนำหน้า)
      const isIntegerString = /^-?\d+$/.test(trimmed);
      const value = Number(trimmed);

      // หากไม่ใช่จำนวนเต็ม หรือเป็นค่าติดลบ ให้โยน HTTP 400 Bad Request
      if (!isIntegerString || !Number.isInteger(value) || value < 0) {
        throw new BadRequestException(
          'maxPrice must be an integer greater than or equal to 0',
        );
      }
      parsedMaxPrice = value;
    }

    // กรองรายการตามเงื่อนไขที่ระบุ
    const filtered = this.items.filter((item) => {
      // กรองตามชื่อร้านแบบไม่สนใจตัวพิมพ์เล็ก-ใหญ่ (case-insensitive) และตัดช่องว่างหัว-ท้าย
      if (filters.shop !== undefined && filters.shop.trim() !== '') {
        if (
          item.shop.trim().toLowerCase() !== filters.shop.trim().toLowerCase()
        ) {
          return false;
        }
      }
      // กรองเฉพาะเมนูที่ราคาน้อยกว่าหรือเท่ากับ maxPrice
      if (parsedMaxPrice !== undefined && item.price > parsedMaxPrice) {
        return false;
      }
      return true;
    });

    // คำนวณตำแหน่งเริ่มต้นแล้วตัดข้อมูลเฉพาะหน้าปัจจุบัน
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

  // ค้นหาเมนูจากคำค้นหา (q) โดยเทียบกับชื่อเมนู ชื่อร้าน และหมวดหมู่
  search(q: string): Menu[] {
    const keyword = q.trim().toLowerCase();
    // ถ้าไม่ได้กรอกคำค้นหา (หรือมีแต่ช่องว่าง) ให้คืนสำเนาข้อมูลทั้งหมด
    if (!keyword) {
      return [...this.items];
    }
    return this.items.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.shop.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword),
    );
  }

  // ค้นหาเมนูเดี่ยวตาม id; ถ้าไม่พบให้โยน HTTP 404 Not Found
  findOne(id: number): Menu {
    const item = this.items.find((m) => m.id === id);
    if (!item) {
      throw new NotFoundException(`Menu with id ${id} not found`);
    }
    return item;
  }

  // สร้างเมนูใหม่โดยคำนวณ id ถัดไปจากค่า id สูงสุดที่มีอยู่ (หรือเริ่มที่ 1 หากรายการว่าง)
  create(dto: CreateMenuDto): Menu {
    const nextId =
      this.items.length > 0
        ? Math.max(...this.items.map((m) => m.id)) + 1
        : 1;
    const created: Menu = {
      id: nextId,
      ...dto,
    };
    this.items.push(created);
    return created;
  }

  // แก้ไขข้อมูลเมนูตาม id โดยอัปเดตเฉพาะฟิลด์ที่ส่งมาใน dto
  update(id: number, dto: UpdateMenuDto): Menu {
    const item = this.findOne(id); // ถ้าไม่เจอจะโยน NotFoundException ทันที
    Object.assign(item, dto);
    return item;
  }

  // ลบเมนูตาม id ออกจาก array ในหน่วยความจำ
  remove(id: number): void {
    const item = this.findOne(id); // ตรวจก่อนว่ามีรายการนี้อยู่จริงหรือไม่
    this.items.splice(this.items.indexOf(item), 1);
  }
}
//ทำหน้าที่เป็น Controller ชั้นรับ HTTP Request และส่งต่อให้ MenusService ประมวลผล 
// สำหรับทรัพยากรเมนูอาหารภายใต้เส้นทางหลัก /v1/menus

import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';

// จำกัดจำนวนรายการสูงสุดต่อหน้า เพื่อป้องกันการดึงข้อมูลทีละเยอะเกินไป
const MAX_LIMIT = 50;

// กำหนด path เป็น 'menus' และเวอร์ชันเป็น '1' -> URL หลักจะเป็น /v1/menus
@Controller({
  path: 'menus',
  version: '1',
})
export class MenusController {
  // Inject MenusService เข้ามาใช้งาน
  constructor(private readonly menusService: MenusService) {}

  // GET /v1/menus : ดึงรายการเมนูแบบกรองเงื่อนไขและแบ่งหน้า (Pagination)
  @Get()
  findAll(
    @Query('shop') shop?: string, // กรองตามชื่อร้าน (ไม่บังคับ)
    @Query('maxPrice') maxPrice?: string, // กรองตามราคาสูงสุด (ไม่บังคับ)
    @Query('page') page = '1', // เลขหน้าเริ่มต้นเป็น '1'
    @Query('limit') limit = '10', // จำนวนรายการต่อหน้าเริ่มต้นเป็น '10'
  ) {
    // แปลงค่า page และ limit จาก string เป็น number
    const parsedPage = Number(page);
    const parsedLimit = Number(limit);

    // ถ้า page ไม่ใช่จำนวนเต็มหรือน้อยกว่า 1 ให้ใช้หน้า 1 แทน
    const safePage =
      Number.isInteger(parsedPage) && parsedPage >= 1 ? parsedPage : 1;

    // ถ้า limit ใช้ได้ ให้จำกัดไม่ให้เกิน MAX_LIMIT; ถ้าใช้ไม่ได้ให้ใช้ 10 แทน
    const safeLimit =
      Number.isInteger(parsedLimit) && parsedLimit >= 1
        ? Math.min(parsedLimit, MAX_LIMIT)
        : 10;

    return this.menusService.findAll({ shop, maxPrice }, safePage, safeLimit);
  }

  // GET /v1/menus/search?q=... : ค้นหาเมนูตามคำค้นหา
  // วางไว้ก่อน @Get(':id') เพื่อไม่ให้คำว่า "search" ถูกตีความเป็น :id
  @Get('search')
  search(@Query('q') q = '') {
    return this.menusService.search(q);
  }

  // GET /v1/menus/:id : ดึงข้อมูลเมนูเดี่ยวตาม id (แปลงเป็นตัวเลขด้วย ParseIntPipe)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  // POST /v1/menus : สร้างเมนูใหม่ และคืน HTTP status 201 (Created)
  @Post()
  @HttpCode(201)
  create(@Body() createMenuDto: CreateMenuDto) {
    return this.menusService.create(createMenuDto);
  }

  // PATCH /v1/menus/:id : แก้ไขข้อมูลเมนูบางส่วนตาม id
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMenuDto: UpdateMenuDto,
  ) {
    return this.menusService.update(id, updateMenuDto);
  }

  // DELETE /v1/menus/:id : ลบเมนูตาม id และคืน HTTP status 204 (No Content)
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}
import { NestFactory } from '@nestjs/core';
import { VersioningType } from '@nestjs/common';
import { z } from 'zod';
import { AppModule } from './app.module.js';

async function bootstrap() {
  // ตั้งค่าข้อความ error ของ Zod ให้เป็นภาษาไทย
  z.config(z.locales.th());

  const app = await NestFactory.create(AppModule);

  // เปิดใช้งาน URI Versioning (เช่น /v1/...) และกำหนดค่าเริ่มต้นเป็นเวอร์ชัน '1'
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  await app.listen(3000);
}
bootstrap();
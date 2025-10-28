import 'reflect-metadata';
import * as dotenv from 'dotenv';
dotenv.config();

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import express, { json, urlencoded } from 'express';
import { join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { TypeOrmExceptionFilter } from './common/filters/typeorm-exception.filter';

function ensureDir(dir: string) { if (!existsSync(dir)) mkdirSync(dir, { recursive: true }); }

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    transformOptions: { enableImplicitConversion: true },
    forbidNonWhitelisted: true,
    stopAtFirstError: true,
  }));

  app.useGlobalFilters(new TypeOrmExceptionFilter());

  const port = Number(process.env.PORT) || 4000;
  const corsOrigin = process.env.CORS_ORIGIN || '*';
  app.enableCors({ origin: corsOrigin, credentials: true });

  // upload images
  const uploadDir = process.env.UPLOAD_DIR || 'uploads';
  ensureDir(join(process.cwd(), uploadDir));
  app.use('/uploads', express.static(join(process.cwd(), uploadDir)));

  app.use(json({ limit: '10mb' }));
  app.use(urlencoded({ extended: true }));

  const config = new DocumentBuilder()
    .setTitle('Hungry4Change API')
    .setDescription('JWT-protected API with uploads')
    .setVersion('1.2.1')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/docs', app, document);

  await app.listen(port);
  console.log(`API: http://localhost:${port}`);
  console.log(`Docs: http://localhost:${port}/docs`);
}
if (require.main === module) {
  bootstrap();
}
bootstrap();

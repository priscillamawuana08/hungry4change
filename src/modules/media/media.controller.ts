import { BadRequestException, Controller, Delete, Get, Param, ParseIntPipe, Post, Query, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { MediaService } from './media.service';
import { Public } from '../auth/public.decorator';

function ensureDir(path: string) { if (!existsSync(path)) mkdirSync(path, { recursive: true }); }
const uploadDir = process.env.UPLOAD_DIR || 'uploads'; ensureDir(join(process.cwd(), uploadDir));
const allowedSet = new Set((process.env.ALLOWED_IMAGE_TYPES || 'jpg,jpeg,png,webp,gif').split(',').map(s => s.trim().toLowerCase()));
const maxSize = (Number(process.env.MAX_FILE_SIZE_MB) || 8) * 1024 * 1024;

function fileFilter(req: any, file: Express.Multer.File, cb: (err: any, accept: boolean) => void) {
  const ext = extname(file.originalname || '').replace('.', '').toLowerCase();
  if (!allowedSet.has(ext)) return cb(new BadRequestException(`Invalid file type .${ext}`), false);
  if (!file.mimetype.startsWith('image/')) return cb(new BadRequestException('Only image/* allowed'), false);
  cb(null, true);
}
function filenameGenerator(req: any, file: Express.Multer.File, cb: (err: any, filename: string) => void) {
  const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
  const ext = extname(file.originalname) || ''; cb(null, unique + ext.toLowerCase());
}

@Controller('media')
export class MediaController {
  constructor(private service: MediaService) {}
  @Public() @Get() list(@Query('skip', new ParseIntPipe({ optional: true })) skip = 0, @Query('take', new ParseIntPipe({ optional: true })) take = 50) { return this.service.list(skip, Math.min(take, 100)); }
  @Public() @Get(':id') get(@Param('id') id: string) { return this.service.findOne(id); }
  @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }

  @Post('upload')
  @UseInterceptors(FileInterceptor('file', {
    storage: diskStorage({ destination: (_req, _file, cb) => { const abs = join(process.cwd(), uploadDir); ensureDir(abs); cb(null, abs); }, filename: filenameGenerator }),
    fileFilter, limits: { fileSize: maxSize }
  }))
  @Public()
  async upload(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('No file uploaded');
    const relUrl = `/${uploadDir}/${file.filename}`;
    const saved = await this.service.create({ type: 'image', url: relUrl, filename: file.filename, originalName: file.originalname, mimeType: file.mimetype, size: String(file.size) });
    const base = process.env.PUBLIC_BASE_URL; const fullUrl = base ? `${base}${relUrl}` : relUrl;
    return { ...saved, fullUrl };
  }
}

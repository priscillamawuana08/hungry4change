"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MediaController = void 0;
const common_1 = require("@nestjs/common");
// import { FileInterceptor } from '@nestjs/platform-express';
// import { diskStorage } from 'multer';
// import { extname, join } from 'path';
// import { existsSync, mkdirSync } from 'fs';
const media_service_1 = require("./media.service");
const public_decorator_1 = require("../auth/public.decorator");
// function ensureDir(path: string) { if (!existsSync(path)) mkdirSync(path, { recursive: true }); }
// const uploadDir = process.env.UPLOAD_DIR || 'uploads'; ensureDir(join(process.cwd(), uploadDir));
// const allowedSet = new Set((process.env.ALLOWED_IMAGE_TYPES || 'jpg,jpeg,png,webp,gif').split(',').map(s => s.trim().toLowerCase()));
// const maxSize = (Number(process.env.MAX_FILE_SIZE_MB) || 8) * 1024 * 1024;
// function fileFilter(req: any, file: Express.Multer.File, cb: (err: any, accept: boolean) => void) {
//   const ext = extname(file.originalname || '').replace('.', '').toLowerCase();
//   if (!allowedSet.has(ext)) return cb(new BadRequestException(`Invalid file type .${ext}`), false);
//   if (!file.mimetype.startsWith('image/')) return cb(new BadRequestException('Only image/* allowed'), false);
//   cb(null, true);
// }
// function filenameGenerator(req: any, file: Express.Multer.File, cb: (err: any, filename: string) => void) {
//   const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
//   const ext = extname(file.originalname) || ''; cb(null, unique + ext.toLowerCase());
// }
let MediaController = class MediaController {
    constructor(service) {
        this.service = service;
    }
    list(skip = 0, take = 50) { return this.service.list(skip, Math.min(take, 100)); }
    get(id) { return this.service.findOne(id); }
    remove(id) { return this.service.remove(id); }
    async upload(file) {
        // if (!file) throw new BadRequestException('No file uploaded');
        // const relUrl = `/${uploadDir}/${file.filename}`;
        // const saved = await this.service.create({ type: 'image', url: relUrl, filename: file.filename, originalName: file.originalname, mimeType: file.mimetype, size: String(file.size) });
        // const base = process.env.PUBLIC_BASE_URL; const fullUrl = base ? `${base}${relUrl}` : relUrl;
        // return { ...saved, fullUrl };
    }
};
exports.MediaController = MediaController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('skip', new common_1.ParseIntPipe({ optional: true }))),
    __param(1, (0, common_1.Query)('take', new common_1.ParseIntPipe({ optional: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], MediaController.prototype, "list", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MediaController.prototype, "get", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MediaController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)('upload')
    // @UseInterceptors(FileInterceptor('file', {
    //   storage: diskStorage({ destination: (_req, _file, cb) => { const abs = join(process.cwd(), uploadDir); ensureDir(abs); cb(null, abs); }, filename: filenameGenerator }),
    //   fileFilter, limits: { fileSize: maxSize }
    // }))
    ,
    (0, public_decorator_1.Public)(),
    __param(0, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MediaController.prototype, "upload", null);
exports.MediaController = MediaController = __decorate([
    (0, common_1.Controller)('media'),
    __metadata("design:paramtypes", [media_service_1.MediaService])
], MediaController);

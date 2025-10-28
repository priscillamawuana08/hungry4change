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
exports.VolunteersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const volunteer_entity_1 = require("./entities/volunteer.entity");
let VolunteersService = class VolunteersService {
    constructor(repo) {
        this.repo = repo;
    }
    findAll() { return this.repo.find({ order: { name: 'ASC' } }); }
    create(dto) { const v = this.repo.create(dto); return this.repo.save(v); }
    async update(id, dto) { const v = await this.repo.findOne({ where: { id } }); if (!v)
        throw new common_1.NotFoundException('Volunteer not found'); Object.assign(v, dto); return this.repo.save(v); }
    async remove(id) { const found = await this.repo.findOne({ where: { id } }); if (!found)
        throw new common_1.NotFoundException('Volunteer not found'); await this.repo.remove(found); return { deleted: true }; }
};
exports.VolunteersService = VolunteersService;
exports.VolunteersService = VolunteersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(volunteer_entity_1.Volunteer)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], VolunteersService);

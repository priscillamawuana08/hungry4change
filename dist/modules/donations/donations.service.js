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
exports.DonationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const donation_entity_1 = require("./entities/donation.entity");
const cause_entity_1 = require("../causes/entities/cause.entity");
let DonationsService = class DonationsService {
    constructor(repo, causeRepo) {
        this.repo = repo;
        this.causeRepo = causeRepo;
    }
    async create(dto) {
        const cause = await this.causeRepo.findOne({ where: { id: dto.causeId } });
        if (!cause)
            throw new common_1.NotFoundException('Cause not found');
        const donation = this.repo.create({ cause, donorName: dto.donorName, donorEmail: dto.donorEmail, amount: dto.amount });
        const saved = await this.repo.save(donation);
        const newRaised = (parseFloat(cause.raisedAmount || '0') + parseFloat(dto.amount)).toFixed(2);
        cause.raisedAmount = newRaised;
        await this.causeRepo.save(cause);
        return saved;
    }
    findByCause(causeId) { return this.repo.find({ where: { cause: { id: causeId } }, order: { createdAt: 'DESC' } }); }
    async stats() {
        const rows = await this.repo.createQueryBuilder('d').leftJoin('d.cause', 'c').select('c.id', 'causeId').addSelect('c.title', 'title').addSelect('SUM(d.amount)::text', 'total').groupBy('c.id').addGroupBy('c.title').getRawMany();
        const overall = await this.repo.createQueryBuilder('d').select('COALESCE(SUM(d.amount),0)::text', 'overall').getRawOne();
        return { byCause: rows, overall: overall?.overall || '0' };
    }
};
exports.DonationsService = DonationsService;
exports.DonationsService = DonationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(donation_entity_1.Donation)),
    __param(1, (0, typeorm_1.InjectRepository)(cause_entity_1.Cause)),
    __metadata("design:paramtypes", [typeorm_2.Repository, typeorm_2.Repository])
], DonationsService);

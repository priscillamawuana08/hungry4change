import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cause } from './entities/cause.entity';
import { CreateCauseDto } from './dto/create-cause.dto';
import { UpdateCauseDto } from './dto/update-cause.dto';

@Injectable()
export class CausesService {
  constructor(@InjectRepository(Cause) private repo: Repository<Cause>) {}
  findAll() { return this.repo.find({ order: { createdAt: 'DESC' } }); }
  findOne(id: string) { return this.repo.findOne({ where: { id } }); }
  async create(dto: CreateCauseDto) { const cause = this.repo.create({ ...dto, raisedAmount: '0', title: dto.title }); return this.repo.save(cause); }
  async update(id: string, dto: UpdateCauseDto) { const found = await this.repo.findOne({ where: { id } }); if (!found) throw new NotFoundException('Cause not found'); Object.assign(found, dto); return this.repo.save(found); }
  async remove(id: string) { const found = await this.repo.findOne({ where: { id } }); if (!found) throw new NotFoundException('Cause not found'); await this.repo.remove(found); return { deleted: true }; }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Media } from './entities/media.entity';

@Injectable()
export class MediaService {
  constructor(@InjectRepository(Media) private repo: Repository<Media>) {}
  async create(attrs: Partial<Media>) { const m = this.repo.create(attrs); return this.repo.save(m); }
  list(skip = 0, take = 50) { return this.repo.find({ order: { createdAt: 'DESC' }, skip, take }); }
  async findOne(id: string) { const m = await this.repo.findOne({ where: { id } }); if (!m) throw new NotFoundException('Media not found'); return m; }
  async remove(id: string) { const m = await this.findOne(id); await this.repo.remove(m); return { deleted: true }; }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Blog } from './entities/blog.entity';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';

@Injectable()
export class BlogsService {
  constructor(@InjectRepository(Blog) private repo: Repository<Blog>) {}
  list() { return this.repo.find({ order: { createdAt: 'DESC' } }); }
  async bySlug(slug: string) { const found = await this.repo.findOne({ where: { slug } }); if (!found) throw new NotFoundException('Blog not found'); return found; }
  create(dto: CreateBlogDto) { const b = this.repo.create(dto); return this.repo.save(b); }
  async update(id: string, dto: UpdateBlogDto) { const b = await this.repo.findOne({ where: { id } }); if (!b) throw new NotFoundException('Blog not found'); Object.assign(b, dto); return this.repo.save(b); }
  async remove(id: string) { const b = await this.repo.findOne({ where: { id } }); if (!b) throw new NotFoundException('Blog not found'); await this.repo.remove(b); return { deleted: true }; }
}

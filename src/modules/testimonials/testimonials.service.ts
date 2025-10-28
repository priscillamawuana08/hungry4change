import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Testimonial } from './entities/testimonial.entity';
import { CreateTestimonialDto } from './dto/create-testimonial.dto';
import { UpdateTestimonialDto } from './dto/update-testimonial.dto';

@Injectable()
export class TestimonialsService {
  constructor(@InjectRepository(Testimonial) private repo: Repository<Testimonial>) {}
  list() { return this.repo.find({ order: { id: 'DESC' } }); }
  create(dto: CreateTestimonialDto) { const t = this.repo.create(dto); return this.repo.save(t); }
  async update(id: string, dto: UpdateTestimonialDto) { const t = await this.repo.findOne({ where: { id } }); if (!t) throw new NotFoundException('Testimonial not found'); Object.assign(t, dto); return this.repo.save(t); }
  async remove(id: string) { const found = await this.repo.findOne({ where: { id } }); if (!found) throw new NotFoundException('Testimonial not found'); await this.repo.remove(found); return { deleted: true }; }
}

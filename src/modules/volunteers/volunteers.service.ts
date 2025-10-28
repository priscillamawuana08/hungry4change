import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Volunteer } from './entities/volunteer.entity';
import { CreateVolunteerDto } from './dto/create-volunteer.dto';
import { UpdateVolunteerDto } from './dto/update-volunteer.dto';

@Injectable()
export class VolunteersService {
  constructor(@InjectRepository(Volunteer) private repo: Repository<Volunteer>) {}
  findAll() { return this.repo.find({ order: { name: 'ASC' } }); }
  create(dto: CreateVolunteerDto) { const v = this.repo.create(dto); return this.repo.save(v); }
  async update(id: string, dto: UpdateVolunteerDto) { const v = await this.repo.findOne({ where: { id } }); if (!v) throw new NotFoundException('Volunteer not found'); Object.assign(v, dto); return this.repo.save(v); }
  async remove(id: string) { const found = await this.repo.findOne({ where: { id } }); if (!found) throw new NotFoundException('Volunteer not found'); await this.repo.remove(found); return { deleted: true }; }
}

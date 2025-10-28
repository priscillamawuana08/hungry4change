import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './entities/event.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

@Injectable()
export class EventsService {
  constructor(@InjectRepository(Event) private repo: Repository<Event>) {}
  list() { return this.repo.find({ order: { date: 'ASC' } }); }
  create(dto: CreateEventDto) { const e = this.repo.create({ ...dto, date: new Date(dto.date) }); return this.repo.save(e); }
  async update(id: string, dto: UpdateEventDto) {
    const e = await this.repo.findOne({ where: { id } });

    if (!e) {
      throw new NotFoundException('Event not found');
    }

    // Create an update payload
    // This will include all properties from the DTO
    // and will only add the 'date' property if dto.date is not null or undefined.
    const updatePayload = {
      ...dto,
      ...(dto.date && { date: new Date(dto.date) }),
    };

    // Assign the updated properties to the found event
    Object.assign(e, updatePayload);

    return this.repo.save(e);
  }
  async remove(id: string) { const found = await this.repo.findOne({ where: { id } }); if (!found) throw new NotFoundException('Event not found'); await this.repo.remove(found); return { deleted: true }; }
}

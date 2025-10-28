import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Donation } from './entities/donation.entity';
import { CreateDonationDto } from './dto/create-donation.dto';
import { Cause } from '../causes/entities/cause.entity';

@Injectable()
export class DonationsService {
  constructor(@InjectRepository(Donation) private repo: Repository<Donation>, @InjectRepository(Cause) private causeRepo: Repository<Cause>) {}
  async create(dto: CreateDonationDto) {
    const cause = await this.causeRepo.findOne({ where: { id: dto.causeId } });
    if (!cause) throw new NotFoundException('Cause not found');
    const donation = this.repo.create({ cause, donorName: dto.donorName, donorEmail: dto.donorEmail, amount: dto.amount });
    const saved = await this.repo.save(donation);
    const newRaised = (parseFloat(cause.raisedAmount || '0') + parseFloat(dto.amount)).toFixed(2);
    cause.raisedAmount = newRaised; await this.causeRepo.save(cause);
    return saved;
  }
  findByCause(causeId: string) { return this.repo.find({ where: { cause: { id: causeId } }, order: { createdAt: 'DESC' } }); }
  async stats() {
    const rows = await this.repo.createQueryBuilder('d').leftJoin('d.cause','c').select('c.id','causeId').addSelect('c.title','title').addSelect('SUM(d.amount)::text','total').groupBy('c.id').addGroupBy('c.title').getRawMany();
    const overall = await this.repo.createQueryBuilder('d').select('COALESCE(SUM(d.amount),0)::text','overall').getRawOne();
    return { byCause: rows, overall: overall?.overall || '0' };
  }
}

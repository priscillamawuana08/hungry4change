import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contact } from './entities/contact.entity';
import { UpdateContactDto } from './dto/update-contact.dto';

@Injectable()
export class ContactService {
  constructor(@InjectRepository(Contact) private repo: Repository<Contact>) {}

  /** Always return exactly one row (create with defaults if missing). */
  private async ensure(): Promise<Contact> {
    const [existing] = await this.repo.find({ take: 1 });
    if (existing) return existing;
    const created = this.repo.create({
      email: '',
      phone: '',
      address: '',
      socialLinks: {},
    });
    return this.repo.save(created);
  }

  async get() {
    const c = await this.ensure();
    // Never return nulls to the client
    return {
      ...c,
      email: c.email || '',
      phone: c.phone || '',
      address: c.address || '',
      socialLinks: c.socialLinks || {},
    };
  }

  async update(dto: UpdateContactDto) {
    const c = await this.ensure();

    // Be forgiving if a JSON string sneaks in from the client
    if (typeof (dto as any).socialLinks === 'string') {
      try { (dto as any).socialLinks = JSON.parse((dto as any).socialLinks); } catch { /* leave as-is; DTO validation will catch */ }
    }

    this.repo.merge(c, dto);
    const saved = await this.repo.save(c);

    return {
      ...saved,
      email: saved.email || '',
      phone: saved.phone || '',
      address: saved.address || '',
      socialLinks: saved.socialLinks || {},
    };
  }
}

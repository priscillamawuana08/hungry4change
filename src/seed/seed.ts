import 'reflect-metadata';
import * as dotenv from 'dotenv';
dotenv.config();
import { DataSource } from 'typeorm';
import { Cause } from '../modules/causes/entities/cause.entity';
import { Volunteer } from '../modules/volunteers/entities/volunteer.entity';
import { Event } from '../modules/events/entities/event.entity';
import { Blog } from '../modules/blogs/entities/blog.entity';
import { Testimonial } from '../modules/testimonials/entities/testimonial.entity';
import { Contact } from '../modules/contact/entities/contact.entity';
import { Donation } from '../modules/donations/entities/donation.entity';
import { Media } from '../modules/media/entities/media.entity';
import { User } from '../modules/auth/user.entity';
import * as bcrypt from 'bcryptjs';

const ds = new DataSource({ type: 'postgres', url: process.env.DATABASE_URL, entities: [Cause, Volunteer, Event, Blog, Testimonial, Contact, Donation, Media, User], synchronize: true });

async function run() {
  await ds.initialize();
  const userRepo = ds.getRepository(User);
  if (await userRepo.count() === 0) {
    const email = process.env.ADMIN_EMAIL || 'admin@hungry4change.local';
    const name = process.env.ADMIN_NAME || 'Administrator';
    const password = process.env.ADMIN_PASSWORD || 'admin123';
    const passwordHash = await bcrypt.hash(password, 10);
    await userRepo.save(userRepo.create({ email, name, passwordHash }));
    console.log(`Seeded admin: ${email} / ${password}`);
  }
  console.log('Seed done.');
  await ds.destroy();
}
run().catch(e=>{ console.error(e); process.exit(1) });

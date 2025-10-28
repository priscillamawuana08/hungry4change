import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Testimonial {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column({ nullable: true }) role: string;
  @Column({ type: 'text' }) message: string;
  @Column({ nullable: true }) imageUrl: string;
}

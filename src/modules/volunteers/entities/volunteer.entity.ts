import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Volunteer {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column({ default: 'Volunteer' }) role: string;
  @Column({ type: 'text', nullable: true }) bio: string;
  @Column({ nullable: true }) imageUrl: string;
  @Column({ type: 'jsonb', nullable: true }) socialLinks: Record<string, string>;
}

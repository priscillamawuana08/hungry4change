import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Contact {
  @PrimaryGeneratedColumn('uuid') id: string;

  @Column({ nullable: true, default: '' })
  email: string;

  @Column({ nullable: true, default: '' })
  phone: string;

  @Column({ nullable: true, default: '' })
  address: string;

  // default to {} at the DB level
  @Column({ type: 'jsonb', nullable: true, default: () => "'{}'::jsonb" })
  socialLinks: Record<string, string>;
}

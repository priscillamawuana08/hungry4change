import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Blog {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() title: string;
  @Column({ unique: true }) slug: string;
  @Column({ type: 'text', nullable: true }) excerpt: string;
  @Column({ type: 'text' }) content: string;
  @Column({ nullable: true }) imageUrl: string;
  @CreateDateColumn() createdAt: Date;
}

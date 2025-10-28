import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Event {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() title: string;
  @Column() location: string;
  @Column({ type: 'timestamp' }) date: Date;
  @Column({ type: 'text', nullable: true }) description: string;
  @Column({ nullable: true }) imageUrl: string;
  @CreateDateColumn() createdAt: Date;
}

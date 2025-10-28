import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Donation } from '../../donations/entities/donation.entity';
export type CauseStatus = 'active' | 'completed' | 'archived';
@Entity()
export class Cause {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() title: string;
  @Column() category: string;
  @Column({ type: 'text' }) description: string;
  @Column({ type: 'decimal', precision: 12, scale: 2 }) goalAmount: string;
  @Column({ type: 'decimal', precision: 12, scale: 2, default: '0' }) raisedAmount: string;
  @Column({ nullable: true }) imageUrl: string;
  @Column({ default: 'active' }) status: CauseStatus;
  @OneToMany(() => Donation, (d) => d.cause) donations: Donation[];
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}

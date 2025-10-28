import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Cause } from '../../causes/entities/cause.entity';
@Entity()
export class Donation {
  @PrimaryGeneratedColumn('uuid') id: string;
  @ManyToOne(() => Cause, (c) => c.donations, { onDelete: 'CASCADE' }) cause: Cause;
  @Column({ nullable: true }) donorName: string;
  @Column({ nullable: true }) donorEmail: string;
  @Column({ type: 'decimal', precision: 12, scale: 2 }) amount: string;
  @CreateDateColumn() createdAt: Date;
}

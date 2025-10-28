import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';
export type MediaType = 'image' | 'video';
@Entity()
export class Media {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ default: 'image' }) type: MediaType;
  @Column() url: string;
  @Column() filename: string;
  @Column({ nullable: true }) originalName: string;
  @Column({ nullable: true }) mimeType: string;
  @Column({ type: 'bigint', nullable: true }) size: string;
  @Column({ nullable: true }) caption: string;
  @Column({ nullable: true }) altText: string;
  @CreateDateColumn() createdAt: Date;
}

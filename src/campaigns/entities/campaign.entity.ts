import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Campaign {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column({ type: 'text' })
  story: string;

  @Column({ type: 'text' }) // store base64
  imageUrl: string;

  @Column({ default: 0 })
  raised: number;

  @Column()
  goal: number;

  @Column({ default: 0 })
  donors: number;

  @Column()
  daysLeft: number;

  @Column()
  category: string;

  @Column("text", { array: true, nullable: true })
  documents: string[];
}

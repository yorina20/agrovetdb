import { Entity, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Supplier } from '../../supplier/entities/supplier.entity';
import { User } from '../../user/entities/user.entity';
import { EntryDetail } from '../../entrydetail/entities/entrydetail.entity';

@Entity({ name: 'entry' })
export class Entry extends BaseEntity {
  @ManyToOne(() => Supplier, (supplier) => supplier.entries)
  @JoinColumn({ name: 'supplier_id' })
  supplier: Supplier;

  @ManyToOne(() => User, (user) => user.entries)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'date' })
  date: Date;

  @Column({ type: 'varchar' })
  document_number: string;

  @OneToMany(() => EntryDetail, (detail) => detail.entry)
  details: EntryDetail[];
}

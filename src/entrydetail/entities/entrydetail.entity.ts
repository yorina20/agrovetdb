import { Entity, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Entry } from '../../entry/entities/entry.entity';
import { Product } from '../../product/entities/product.entity';
import { Kardex } from '../../kardex/entities/kardex.entity';
import { Batch } from '../../batch/entities/batch.entity'; 

@Entity({ name: 'entrydetail' })
export class EntryDetail extends BaseEntity {
  @ManyToOne(() => Entry, (entry) => entry.details)
  @JoinColumn({ name: 'entry_id' })
  entry: Entry;

  @ManyToOne(() => Product, (product) => product.entryDetails)
  @JoinColumn({ name: 'product_id' })
  product: Product;

  @Column({ type: 'int' })
  quantity: number;

  @Column({ type: 'numeric' })
  unit_price: number;

  @Column({ type: 'numeric' })
  subtotal: number;

  @OneToMany(() => Batch, (batch) => batch.entryDetail)
  batches: Batch[];

  @OneToMany(() => Kardex, (kardex) => kardex.entryDetail)
  kardexEntries: Kardex[];
}

import { Entity, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Unit } from '../../unit/entities/unit.entity';
import { Category } from '../../category/entities/category.entity';
import { EntryDetail } from '../../entrydetail/entities/entrydetail.entity';
import { ExitDetail } from '../../exitdetail/entities/exitdetail.entity';
import { Batch } from '../../batch/entities/batch.entity';
import { ProductPresentation } from '../../productpresentation/entities/productpresentation.entity';

@Entity({ name: 'product' })
export class Product extends BaseEntity {
  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar', nullable: true })
  description: string;

  @Column({ type: 'numeric' })
  purchase_price: number;

  @Column({ type: 'numeric' })
  sale_price: number;

  @Column({ type: 'int' })
  current_stock: number;

  @Column({ type: 'int' })
  min_stock: number;

  @Column({ type: 'int' })
  max_stock: number;

  @Column({ type: 'date', nullable: true })
  expiration_date: Date;

  @ManyToOne(() => Unit, (unit) => unit.products)
  @JoinColumn({ name: 'unit_id' })
  unit: Unit;

  @ManyToOne(() => Category, (category) => category.products)
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @OneToMany(() => EntryDetail, (detail) => detail.product)
  entryDetails: EntryDetail[];

  @OneToMany(() => ExitDetail, (detail) => detail.product)
  exitDetails: ExitDetail[];

  @OneToMany(() => Batch, (batch) => batch.product)
  batches: Batch[];

  @OneToMany(() => ProductPresentation, (pres) => pres.product)
  presentations: ProductPresentation[];
}

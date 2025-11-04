import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Product } from '../../product/entities/product.entity';
import { Unit } from '../../unit/entities/unit.entity';

@Entity({ name: 'productpresentation' })
export class ProductPresentation extends BaseEntity {
  @ManyToOne(() => Product, (product) => product.presentations)
  @JoinColumn({ name: 'product_id' })
  product: Product;

  @ManyToOne(() => Unit, (unit) => unit.presentations)
  @JoinColumn({ name: 'unit_id' })
  unit: Unit;

  @Column({ type: 'numeric' })
  conversion_factor: number;
}

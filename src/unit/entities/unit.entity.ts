import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Product } from '../../product/entities/product.entity';
import { ProductPresentation } from '../../productpresentation/entities/productpresentation.entity';

@Entity({ name: 'unit' })
export class Unit extends BaseEntity {
  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar' })
  abbreviation: string;

  @OneToMany(() => Product, (product) => product.unit)
  products: Product[];

  @OneToMany(() => ProductPresentation, (pres) => pres.unit)
  presentations: ProductPresentation[];
}

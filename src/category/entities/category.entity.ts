import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Product } from '../../product/entities/product.entity';
import { SubCategory } from '../../subcategory/entities/subcategory.entity';

@Entity({ name: 'category' })
export class Category extends BaseEntity {
  @Column({ type: 'varchar' })
  name: string;

  @OneToMany(() => Product, (product) => product.category)
  products: Product[];

  @OneToMany(() => SubCategory, (sub) => sub.category)
  subcategories: SubCategory[];
}

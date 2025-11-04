import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual } from 'typeorm';
import { Batch } from '../batch/entities/batch.entity';
import { Product } from '../product/entities/product.entity';
import * as dayjs from 'dayjs';

@Injectable()
export class NotificationService {
  constructor(
    @InjectRepository(Batch)
    private readonly batchRepo: Repository<Batch>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  async getNotifications(): Promise<
    { type: string; message: string; product?: string }[]
  > {
    const notifications: { type: string; message: string; product?: string }[] =
      [];

    const today = dayjs();
    const alertDays = [1, 10, 15];

    // 1. Revisar productos que están por vencer
    for (const days of alertDays) {
  const targetDate = today.add(days, 'day').toDate();

  const expiring = await this.batchRepo.find({
    where: { expiration_date: LessThanOrEqual(targetDate) },
    relations: ['product'],
  });

  for (const batch of expiring) {
    const message = `El producto ${batch.product.name} vence en ${days} día(s)`;
    notifications.push({
      type: 'expiracion',
      message,
      product: batch.product.name,
    });
  }
}


    //2. Revisar productos con bajo stock
    const lowStock = await this.productRepo
      .createQueryBuilder('product')
      .where('product.current_stock <= product.min_stock')
      .getMany();

    for (const product of lowStock) {
      const message = `El producto ${product.name} tiene stock bajo (${product.current_stock}/${product.min_stock})`;
      notifications.push({
        type: 'stock',
        message,
        product: product.name,
      });
    }

    return notifications;
  }
}

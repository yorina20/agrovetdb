import { Module } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { NotificationController } from './notification.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Batch } from '../batch/entities/batch.entity';
import { Product } from '../product/entities/product.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Batch, Product])],
  controllers: [NotificationController],
  providers: [NotificationService],
})
export class NotificationModule {}

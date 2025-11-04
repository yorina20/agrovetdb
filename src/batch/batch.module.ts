import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BatchService } from './batch.service';
import { BatchController } from './batch.controller';
import { Batch } from './entities/batch.entity';
import { Product } from '../product/entities/product.entity'; 
import { EntryDetail } from '../entrydetail/entities/entrydetail.entity';
import { ExitDetail } from '../exitdetail/entities/exitdetail.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Batch, Product, EntryDetail, ExitDetail]), 
  ],
  controllers: [BatchController],
  providers: [BatchService],
  exports: [TypeOrmModule], 
})
export class BatchModule {}

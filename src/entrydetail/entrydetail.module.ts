import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EntrydetailService } from './entrydetail.service';
import { EntrydetailController } from './entrydetail.controller';
import { EntryDetail } from './entities/entrydetail.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EntryDetail])],
  providers: [EntrydetailService],
  controllers: [EntrydetailController],
})
export class EntrydetailModule {}

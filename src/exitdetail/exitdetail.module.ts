import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExitdetailService } from './exitdetail.service';
import { ExitdetailController } from './exitdetail.controller';
import { ExitDetail } from './entities/exitdetail.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ExitDetail])],
  providers: [ExitdetailService],
  controllers: [ExitdetailController],
})
export class ExitdetailModule {}

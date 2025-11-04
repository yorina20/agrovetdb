import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ExitService } from './exit.service';
import { ExitController } from './exit.controller';
import { Exit } from './entities/exit.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Exit])],
  providers: [ExitService],
  controllers: [ExitController],
})
export class ExitModule {}

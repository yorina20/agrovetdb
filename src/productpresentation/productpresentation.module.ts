import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductpresentationService } from './productpresentation.service';
import { ProductpresentationController } from './productpresentation.controller';
import { ProductPresentation } from './entities/productpresentation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProductPresentation])],
  providers: [ProductpresentationService],
  controllers: [ProductpresentationController],
})
export class ProductpresentationModule {}

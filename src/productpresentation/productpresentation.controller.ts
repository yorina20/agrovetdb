import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProductpresentationService } from './productpresentation.service';
import { CreateProductpresentationDto } from './dto/create-productpresentation.dto';
import { UpdateProductpresentationDto } from './dto/update-productpresentation.dto';

@Controller('productpresentation')
export class ProductpresentationController {
  constructor(private readonly productpresentationService: ProductpresentationService) {}

  @Post()
  create(@Body() createProductpresentationDto: CreateProductpresentationDto) {
    return this.productpresentationService.create(createProductpresentationDto);
  }

  @Get()
  findAll() {
    return this.productpresentationService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productpresentationService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductpresentationDto: UpdateProductpresentationDto) {
    return this.productpresentationService.update(+id, updateProductpresentationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productpresentationService.remove(+id);
  }
}

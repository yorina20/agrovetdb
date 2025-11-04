import { Injectable } from '@nestjs/common';
import { CreateProductpresentationDto } from './dto/create-productpresentation.dto';
import { UpdateProductpresentationDto } from './dto/update-productpresentation.dto';

@Injectable()
export class ProductpresentationService {
  create(createProductpresentationDto: CreateProductpresentationDto) {
    return 'This action adds a new productpresentation';
  }

  findAll() {
    return `This action returns all productpresentation`;
  }

  findOne(id: number) {
    return `This action returns a #${id} productpresentation`;
  }

  update(id: number, updateProductpresentationDto: UpdateProductpresentationDto) {
    return `This action updates a #${id} productpresentation`;
  }

  remove(id: number) {
    return `This action removes a #${id} productpresentation`;
  }
}

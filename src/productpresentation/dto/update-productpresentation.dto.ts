import { PartialType } from '@nestjs/mapped-types';
import { CreateProductpresentationDto } from './create-productpresentation.dto';

export class UpdateProductpresentationDto extends PartialType(CreateProductpresentationDto) {}

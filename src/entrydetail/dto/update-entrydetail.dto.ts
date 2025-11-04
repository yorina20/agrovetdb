import { PartialType } from '@nestjs/mapped-types';
import { CreateEntrydetailDto } from './create-entrydetail.dto';

export class UpdateEntrydetailDto extends PartialType(CreateEntrydetailDto) {}

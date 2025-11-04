import { PartialType } from '@nestjs/mapped-types';
import { CreateExitdetailDto } from './create-exitdetail.dto';

export class UpdateExitdetailDto extends PartialType(CreateExitdetailDto) {}

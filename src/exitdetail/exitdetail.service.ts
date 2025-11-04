import { Injectable } from '@nestjs/common';
import { CreateExitdetailDto } from './dto/create-exitdetail.dto';
import { UpdateExitdetailDto } from './dto/update-exitdetail.dto';

@Injectable()
export class ExitdetailService {
  create(createExitdetailDto: CreateExitdetailDto) {
    return 'This action adds a new exitdetail';
  }

  findAll() {
    return `This action returns all exitdetail`;
  }

  findOne(id: number) {
    return `This action returns a #${id} exitdetail`;
  }

  update(id: number, updateExitdetailDto: UpdateExitdetailDto) {
    return `This action updates a #${id} exitdetail`;
  }

  remove(id: number) {
    return `This action removes a #${id} exitdetail`;
  }
}

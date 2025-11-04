import { Injectable } from '@nestjs/common';
import { CreateEntrydetailDto } from './dto/create-entrydetail.dto';
import { UpdateEntrydetailDto } from './dto/update-entrydetail.dto';

@Injectable()
export class EntrydetailService {
  create(createEntrydetailDto: CreateEntrydetailDto) {
    return 'This action adds a new entrydetail';
  }

  findAll() {
    return `This action returns all entrydetail`;
  }

  findOne(id: number) {
    return `This action returns a #${id} entrydetail`;
  }

  update(id: number, updateEntrydetailDto: UpdateEntrydetailDto) {
    return `This action updates a #${id} entrydetail`;
  }

  remove(id: number) {
    return `This action removes a #${id} entrydetail`;
  }
}

import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EntrydetailService } from './entrydetail.service';
import { CreateEntrydetailDto } from './dto/create-entrydetail.dto';
import { UpdateEntrydetailDto } from './dto/update-entrydetail.dto';

@Controller('entrydetail')
export class EntrydetailController {
  constructor(private readonly entrydetailService: EntrydetailService) {}

  @Post()
  create(@Body() createEntrydetailDto: CreateEntrydetailDto) {
    return this.entrydetailService.create(createEntrydetailDto);
  }

  @Get()
  findAll() {
    return this.entrydetailService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.entrydetailService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEntrydetailDto: UpdateEntrydetailDto) {
    return this.entrydetailService.update(+id, updateEntrydetailDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.entrydetailService.remove(+id);
  }
}

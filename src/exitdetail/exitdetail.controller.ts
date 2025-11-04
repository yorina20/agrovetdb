import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ExitdetailService } from './exitdetail.service';
import { CreateExitdetailDto } from './dto/create-exitdetail.dto';
import { UpdateExitdetailDto } from './dto/update-exitdetail.dto';

@Controller('exitdetail')
export class ExitdetailController {
  constructor(private readonly exitdetailService: ExitdetailService) {}

  @Post()
  create(@Body() createExitdetailDto: CreateExitdetailDto) {
    return this.exitdetailService.create(createExitdetailDto);
  }

  @Get()
  findAll() {
    return this.exitdetailService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.exitdetailService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateExitdetailDto: UpdateExitdetailDto) {
    return this.exitdetailService.update(+id, updateExitdetailDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.exitdetailService.remove(+id);
  }
}

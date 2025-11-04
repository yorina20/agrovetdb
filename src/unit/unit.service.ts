import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Unit } from './entities/unit.entity';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';

@Injectable()
export class UnitService {
  constructor(
    @InjectRepository(Unit)
    private readonly unitRepository: Repository<Unit>,
  ) {}

  async findAll(): Promise<Unit[]> {
    return this.unitRepository.find();
  }

  async findOne(id: number): Promise<Unit> {
    const unit = await this.unitRepository.findOneBy({ id });
    if (!unit) throw new NotFoundException(`Unidad con ID ${id} no encontrada`);
    return unit;
  }

  async create(data: CreateUnitDto): Promise<Unit> {
    const newUnit = this.unitRepository.create(data);
    return this.unitRepository.save(newUnit);
  }

  async update(id: number, data: UpdateUnitDto): Promise<Unit> {
    const unit = await this.findOne(id);
    Object.assign(unit, data);
    return this.unitRepository.save(unit);
  }

  async remove(id: number): Promise<{ message: string }> {
    const unit = await this.findOne(id);
    await this.unitRepository.remove(unit);
    return { message: 'Unidad eliminada correctamente' };
  }
}

import { Injectable } from '@nestjs/common';
import { CreateColegioDto } from './dto/create-colegio.dto';
import { UpdateColegioDto } from './dto/update-colegio.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Colegio } from './entities/colegio.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ColegiosService {

  constructor(
    @InjectRepository(Colegio)
    private colegioRepository: Repository<Colegio>
  ){}

  async create(createColegioDto: CreateColegioDto) {
    const colegio = this.colegioRepository.create(createColegioDto);
    return await this.colegioRepository.save(colegio);
  }

  async findAll() {
    return await this.colegioRepository.find();
  }

  async findOne(id: number) {
    return await this.colegioRepository
    .createQueryBuilder('colegio')
    .leftJoinAndSelect('colegio.estudiantes', 'estudiante')
    .where('colegio.id = :id', { id })
    .select([
      'colegio.id',
      'colegio.nombre',
      'colegio.direccion',
      'colegio.capacidad',
      'estudiante.nombre',
      'estudiante.apellido'
    ])
    .getOne();
    /*return await this.colegioRepository.findOne({
      where: { id: id },
      relations: ['estudiantes']
    });*/
  }

  async update(id: number, updateColegioDto: UpdateColegioDto) {
    await this.colegioRepository.update(id, updateColegioDto);
  }

  async remove(id: number) {
    return await this.colegioRepository.delete(id);
  }
}

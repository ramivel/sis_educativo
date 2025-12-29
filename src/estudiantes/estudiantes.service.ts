import { BadGatewayException, Injectable } from '@nestjs/common';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';
import { UpdateEstudianteDto } from './dto/update-estudiante.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Estudiante } from './entities/estudiante.entity';
import { In, Repository } from 'typeorm';
import { Colegio } from 'src/colegios/entities/colegio.entity';
import { Materia } from 'src/materias/entities/materia.entity';

@Injectable()
export class EstudiantesService {

  constructor(
    @InjectRepository(Estudiante) private estudianteRepository: Repository<Estudiante>,
    @InjectRepository(Colegio) private colegioRepository: Repository<Colegio>,
    @InjectRepository(Materia) private materiaRepository: Repository<Materia>,
  ){}

  async create(createEstudianteDto: CreateEstudianteDto) {
    const colegio = await this.colegioRepository.findOneBy({ nombre: createEstudianteDto.nombreColegio });
    if (!colegio) {
      throw new BadGatewayException('El colegio no existe');
    }
    let listaMaterias: Materia[] = [];
    if(createEstudianteDto.materiasIds && createEstudianteDto.materiasIds.length > 0){
      listaMaterias = await this.materiaRepository.findBy({
        id: In(createEstudianteDto.materiasIds)
      });
    }
    const estudiante = this.estudianteRepository.create({
      ...createEstudianteDto,
      colegio: colegio,
      materias: listaMaterias
    });
    return await this.estudianteRepository.save(estudiante);
  }

  async findAll() {
    return await this.estudianteRepository.createQueryBuilder('estudiante')
      .leftJoinAndSelect('estudiante.colegio', 'colegio')
      .leftJoinAndSelect('estudiante.materias', 'materia')
      .select([
        'estudiante.id',
        'estudiante.nombre',
        'estudiante.apellido',
        'colegio.nombre',
        'materia.nombre'
      ])
      .getMany();
    /*return await this.estudianteRepository.find({
      relations: ['colegio']
    });*/
  }

  async findOne(id: number) {
    return await this.estudianteRepository.findOne({
      where: { id: id },
      relations: ['colegio', 'materias']
    });
    //return await this.estudianteRepository.findOneBy({ id });
  }

  async update(id: number, updateEstudianteDto: UpdateEstudianteDto) {
    const estudiante = await this.estudianteRepository.findOneBy({ id });
    if (!estudiante) {
      throw new BadGatewayException('El estudiante no existe');
    }
    let colegio;
    if(updateEstudianteDto.nombreColegio){
      colegio =  await this.colegioRepository.findOneBy({
        nombre: updateEstudianteDto.nombreColegio
      });
      if (!colegio) {
        throw new BadGatewayException('El colegio no existe');
      }
    }
    let listaMaterias: Materia[] | undefined;
    if(updateEstudianteDto.materiasIds && updateEstudianteDto.materiasIds.length > 0){
      listaMaterias = await this.materiaRepository.findBy({
        id: In(updateEstudianteDto.materiasIds)
      });
      if(listaMaterias.length !== updateEstudianteDto.materiasIds.length){
        throw new BadGatewayException('Una o más materias no existen');
      }
    }
    return await this.estudianteRepository.save({
      ...estudiante,
      ...updateEstudianteDto,
      colegio,
      materias: listaMaterias
    });
    //return await this.estudianteRepository.update(id, updateEstudianteDto);
  }

  async remove(id: number) {
    const estudiante = await this.estudianteRepository.findOneBy({ id });
    if (!estudiante) {
      throw new BadGatewayException('El estudiante no existe');
    }
    return await this.estudianteRepository.delete(id);
  }
}

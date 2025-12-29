import { Module } from '@nestjs/common';
import { EstudiantesService } from './estudiantes.service';
import { EstudiantesController } from './estudiantes.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Estudiante } from './entities/estudiante.entity';
import { ColegiosModule } from 'src/colegios/colegios.module';
import { Materia } from 'src/materias/entities/materia.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Materia]), TypeOrmModule.forFeature([Estudiante]), ColegiosModule],
  controllers: [EstudiantesController],
  providers: [EstudiantesService],
})
export class EstudiantesModule {}

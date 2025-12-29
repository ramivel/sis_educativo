import { Estudiante } from "src/estudiantes/entities/estudiante.entity";
import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Materia {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @ManyToMany(() => Estudiante, (estudiante) => estudiante.materias)
  estudiantes: Estudiante[];
}

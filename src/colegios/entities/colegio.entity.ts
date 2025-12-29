import { Estudiante } from "src/estudiantes/entities/estudiante.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

// Define esta clase como una entidad de base de datos
@Entity()
export class Colegio {
    // Columna que funciona como clave primaria (Primary Key).
    @PrimaryGeneratedColumn()
    id: number;
    // Columna para almacenar el nombre del colegio/institución
    @Column({unique: true})
    nombre: string;
    // Columna para almacenar la dirección física
    @Column()
    direccion: string; // ¡Corregido de 'direcion' a 'direccion'!
    // Columna para almacenar la capacidad máxima de estudiantes
    @Column()
    capacidad: number;

    @OneToMany(() => Estudiante, (estudiante) => estudiante.colegio)
    estudiantes: Estudiante[];
}

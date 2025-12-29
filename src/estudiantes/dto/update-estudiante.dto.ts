import { PartialType } from '@nestjs/mapped-types';
import { CreateEstudianteDto } from './create-estudiante.dto';
import { IsDateString, IsString, MinLength } from "class-validator";

export class UpdateEstudianteDto extends PartialType(CreateEstudianteDto) {
    // Columna para almacenar el nombre
    @IsString({message: 'El nombre debe ser una cadena de texto'})
    @MinLength(3,{message: 'El nombre debe tener al menos 3 caracteres'})
    nombre: string;
    // Columna para almacenar el apellido
    @IsString({message: 'El apellido debe ser una cadena de texto'})
    @MinLength(3,{message: 'El apellido debe tener al menos 3 caracteres'})
    apellido: string;
    // Columna para almacenar la fecha de nacimiento
    @IsDateString({}, {message: 'La fecha de nacimiento debe tener el formato YYYY-MM-DD'})
    fechaNacimiento: Date;
}

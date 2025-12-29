import { IsArray, IsDateString, IsOptional, IsString, MinLength } from "class-validator";

export class CreateEstudianteDto {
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
    // Columna para almacenar el nombre del colegio al que pertenece el estudiante
    @IsString({message: 'El nombre del colegio debe ser una cadena de texto'})
    nombreColegio: string;
    // Columna para almacenar las materias inscritas del estudiante
    @IsOptional()
    @IsArray({message: 'Las materias deben ser un arreglo de IDs numéricos'})
    materiasIds: number[];
}

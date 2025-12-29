import { PartialType } from '@nestjs/mapped-types';
import { CreateColegioDto } from './create-colegio.dto';
import { IsNumber, IsPositive, IsString, MinLength } from "class-validator";

export class UpdateColegioDto extends PartialType(CreateColegioDto) {
    // Columna para almacenar el nombre del colegio/institución
    @IsString({message: 'El nombre debe ser una cadena de texto'})
    @MinLength(3,{message: 'El nombre debe tener al menos 3 caracteres'})
    nombre: string;
    // Columna para almacenar la dirección física
    @IsString({message: 'La dirección debe ser una cadena de texto'})
    @MinLength(3,{message: 'La dirección debe tener al menos 3 caracteres'})
    direccion: string; // ¡Corregido de 'direcion' a 'direccion'!
    // Columna para almacenar la capacidad máxima de estudiantes
    @IsNumber({},{message: 'La capacidad debe ser un número'})
    @IsPositive({message: 'La capacidad debe ser un número positivo'})
    capacidad: number;
}

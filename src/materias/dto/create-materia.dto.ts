import { IsString } from "class-validator";

export class CreateMateriaDto {

    @IsString({message: 'El nombre de la materia debe ser una cadena de texto'})
    nombre: string;
}

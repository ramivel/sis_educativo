import { IsString } from "class-validator";

export class CreateUsuarioDto {

    @IsString({message: 'El nombre debe ser una cadena de texto'})
    nombre: string;

    @IsString({message: 'El email debe ser una cadena de texto'})
    email: string;

    @IsString({message: 'La contraseña debe ser una cadena de texto'})
    password: string;
}

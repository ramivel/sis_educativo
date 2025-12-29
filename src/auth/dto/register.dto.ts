import { Transform } from "class-transformer";
import { IsEmail, IsString, MinLength } from "class-validator";

export class RegisterDto {

    @IsString({message: 'El nombre debe ser una cadena de texto'})
    @MinLength(3,{message: 'El nombre debe tener al menos 3 caracteres'})
    nombre: string;

    @IsEmail({}, {message: 'El email debe tener un formato válido'})
    email: string;

    @IsString({message: 'La contraseña debe ser una cadena de texto'})
    @MinLength(8,{message: 'La contraseña debe tener al menos 8 caracteres'})
    @Transform(({ value }) => value.trim())
    password: string;
}
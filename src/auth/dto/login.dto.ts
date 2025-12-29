import { Transform } from "class-transformer";
import { IsEmail, IsString, MinLength } from "class-validator";

export class LoginDto{

    @IsEmail({}, {message: 'El email debe tener un formato válido'})
    email: string;

    @IsString({message: 'La contraseña debe ser una cadena de texto'})
    @MinLength(8,{message: 'La contraseña debe tener al menos 8 caracteres'})
    @Transform(({ value }) => value.trim())
    password: string;
}
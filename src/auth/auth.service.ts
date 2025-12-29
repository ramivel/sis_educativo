import { BadRequestException, Injectable } from '@nestjs/common';
import { UsuariosService } from '../usuarios/usuarios.service';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';
import bcryptjs from 'node_modules/bcryptjs';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {

    constructor(
        private readonly usuariosService: UsuariosService,
        private readonly jwtService: JwtService
    ){}

    async register({password, email, nombre}:RegisterDto){
        const usuario = await this.usuariosService.findOneByEmail(email);
        if(usuario){
            throw new BadRequestException('El usuario ya existe');
        }
        const hashedPassword = await bcryptjs.hash(password, 10);
        await this.usuariosService.create({
            nombre,
            email,
            password: hashedPassword
        });
        return {
            message: "Usuario registrado exitosamente"
        }
    }

    async login({email, password}:LoginDto){
        const usuario = await this.usuariosService.findOneByEmail(email);
        if(!usuario){
            throw new BadRequestException('El usuario no encontrado');
        }
        const isPasswordValid = await bcryptjs.compare(password, usuario.password);
        if(!isPasswordValid){
            throw new BadRequestException('Contraseña Incorrecta');
        }
        const payload = {
            email: usuario.email
        };
        const token = await this.jwtService.signAsync(payload);
        return {
            token: token,
            email: usuario.email
        };
    }

}

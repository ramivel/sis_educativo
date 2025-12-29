import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Usuario {

    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    nombre: string;
    @Column({unique: true, nullable: false})
    email: string;
    @Column()
    password: string;

}

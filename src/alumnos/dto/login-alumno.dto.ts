 import { IsString } from 'class-validator';

export class LoginAlumnoDto {

  @IsString()
  usuario: string; // puede ser matricula o folio

  @IsString()
  contrasena: string;
}
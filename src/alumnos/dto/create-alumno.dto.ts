import { IsInt, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateAlumnoDto {
  @IsString() @IsNotEmpty() @MaxLength(120)
  nombre: string;

  @IsString() @IsNotEmpty() @MaxLength(30)
  folio: string;

  @IsString() @IsNotEmpty() @MaxLength(20)
  matricula: string;

  @IsString() @IsNotEmpty() @MaxLength(255)
  contrasena: string;

  @IsInt()
  cuatrimestre: number;

  @IsString() @IsNotEmpty() @MaxLength(120)
  carrera: string;

  @IsString() @IsNotEmpty() @MaxLength(10)
  grupo: string;

  @IsString() @IsNotEmpty() @MaxLength(20)
  generacion: string;
}
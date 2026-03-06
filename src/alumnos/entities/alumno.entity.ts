import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity({ name: 'Alumnos', schema: 'dbo' })
export class Alumno {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'nvarchar', length: 120 })
  nombre: string;

  @Column({ type: 'nvarchar', length: 30, unique: true })
  folio: string;

  @Column({ type: 'nvarchar', length: 20, unique: true })
  matricula: string;

  @Column({ type: 'nvarchar', length: 255 })
  contrasena: string;

  @Column({ type: 'int' })
  cuatrimestre: number;

  @Column({ type: 'nvarchar', length: 120 })
  carrera: string;

  @Column({ type: 'nvarchar', length: 10 })
  grupo: string;

  @Column({ type: 'nvarchar', length: 20 })
  generacion: string;

  @CreateDateColumn({ type: 'datetime' })
  creado_en: Date;
}
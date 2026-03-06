import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Alumno } from './entities/alumno.entity';
import { CreateAlumnoDto } from './dto/create-alumno.dto';
import { UpdateAlumnoDto } from './dto/update-alumno.dto';

@Injectable()
export class AlumnosService {
  constructor(
    @InjectRepository(Alumno) private repo: Repository<Alumno>,
  ) {}

  create(dto: CreateAlumnoDto) {
    const alumno = this.repo.create(dto);
    return this.repo.save(alumno);
  }

  async login(usuario: string, contrasena: string) {
    // Busca por matricula o folio
    const alumno = await this.repo.findOne({
      where: [
        { matricula: usuario },
        { folio: usuario },
      ],
    });

    if (!alumno) {
      return null;
    }

    // Comparación directa (solo si aún NO usas hash)
    if (alumno.contrasena !== contrasena) {
      return null;
    }

    return alumno;
  }

  findAll() {
    return this.repo.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number) {
    const alumno = await this.repo.findOne({ where: { id } });
    if (!alumno) throw new NotFoundException('Alumno no encontrado');
    return alumno;
  }

  async update(id: number, dto: UpdateAlumnoDto) {
    const alumno = await this.findOne(id);
    Object.assign(alumno, dto);
    return this.repo.save(alumno);
  }

  async remove(id: number) {
    const alumno = await this.findOne(id);
    await this.repo.remove(alumno);
    return { ok: true };
  }

  // extra: buscar por matrícula
  async findByMatricula(matricula: string) {
    const alumno = await this.repo.findOne({ where: { matricula } });
    if (!alumno) throw new NotFoundException('Alumno no encontrado');
    return alumno;
  }

  async findByNombre(nombre: string) {
  return this.repo
    .createQueryBuilder('a')
    .where('a.nombre LIKE :nombre', { nombre: `%${nombre}%` })
    .getMany();
  }

  async findByCarrera(carrera: string) {
    return this.repo.find({
      where: { carrera },
    });
  }

  async findByFiltros(cuatrimestre?: number, grupo?: string, generacion?: string) {
    const qb = this.repo.createQueryBuilder('a');

    if (cuatrimestre) {
      qb.andWhere('a.cuatrimestre = :cuatrimestre', { cuatrimestre });
    }

    if (grupo) {
      qb.andWhere('a.grupo = :grupo', { grupo });
    }

    if (generacion) {
      qb.andWhere('a.generacion = :generacion', { generacion });
    }

    return qb.getMany();
  }
}
import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UnauthorizedException } from '@nestjs/common';
import { AlumnosService } from './alumnos.service';
import { CreateAlumnoDto } from './dto/create-alumno.dto';
import { UpdateAlumnoDto } from './dto/update-alumno.dto';
import { LoginAlumnoDto } from './dto/login-alumno.dto';

function toAlumnoResponse(a: any) {
  return {
    nombre: a.nombre,
    folio: a.folio,
    matricula: a.matricula,
    contrasena: a.contrasena,
    cuatrimestre: a.cuatrimestre,
    carrera: a.carrera,
    grupo: a.grupo,
    generacion: a.generacion,
  };
}

@Controller('alumnos')
export class AlumnosController {
  constructor(private readonly service: AlumnosService) {}

  @Post()
  async create(@Body() dto: CreateAlumnoDto) {
    const a = await this.service.create(dto);
    return toAlumnoResponse(a);
  }

  @Post('login')
  async login(@Body() dto: LoginAlumnoDto) {
    const alumno = await this.service.login(dto.usuario, dto.contrasena);

    if (!alumno) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    // Nunca regreses la contraseña
    const { contrasena, ...response } = alumno;
    return response;
  }

  @Get()
  async findAll() {
    const list = await this.service.findAll();
    return list.map(toAlumnoResponse);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const a = await this.service.findOne(+id);
    return toAlumnoResponse(a);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateAlumnoDto) {
    const a = await this.service.update(+id, dto);
    return toAlumnoResponse(a);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }

  // GET /alumnos/matricula/20240001
  @Get('matricula/:matricula')
  async byMatricula(@Param('matricula') matricula: string) {
    const a = await this.service.findByMatricula(matricula);
    return toAlumnoResponse(a);
  }

  @Get('nombre/:nombre')
  findByNombre(@Param('nombre') nombre: string) {
    return this.service.findByNombre(nombre);
  }

  @Get('carrera/:carrera')
  findByCarrera(@Param('carrera') carrera: string) {
    return this.service.findByCarrera(carrera);
  }


  @Get('filtro')
  findByFiltros(
    @Query('cuatrimestre') cuatrimestre?: number,
    @Query('grupo') grupo?: string,
    @Query('generacion') generacion?: string,
  ) {
    return this.service.findByFiltros(
      cuatrimestre ? +cuatrimestre : undefined,
      grupo,
      generacion,
    );
  }
}
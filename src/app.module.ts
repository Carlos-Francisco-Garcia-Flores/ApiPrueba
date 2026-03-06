import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlumnosModule } from './alumnos/alumnos.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mssql',
      host: 'localhost',
      port: 1433,
      username: 'Prueba',              // o tu usuario
      password: 'CarlosFr19',      // tu password
      database: 'Alumnos', // tu BD
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: false, // NO en prod
      options: { encrypt: false }, // si es local, false suele funcionar
    }),
    AlumnosModule,
  ],
})
export class AppModule {}
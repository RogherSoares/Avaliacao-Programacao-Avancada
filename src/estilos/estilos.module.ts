import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstilosService } from './estilos.service';
import { EstilosController } from './estilos.controller';
import { Estilo } from './entities/estilo.entity';
import { Filme } from '../filmes/entities/filme.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Estilo, Filme])],
  controllers: [EstilosController],
  providers: [EstilosService],
})
export class EstilosModule {}

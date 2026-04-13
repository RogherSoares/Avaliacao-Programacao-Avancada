import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FilmesService } from './filmes.service';
import { FilmesController } from './filmes.controller';
import { Filme } from './entities/filme.entity';
import { Estilo } from '../estilos/entities/estilo.entity';
import { Locacao } from '../locacoes/entities/locacao.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Filme, Estilo, Locacao])],
  controllers: [FilmesController],
  providers: [FilmesService],
})
export class FilmesModule {}

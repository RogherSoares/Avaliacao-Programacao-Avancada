import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LocacoesService } from './locacoes.service';
import { LocacoesController } from './locacoes.controller';
import { Locacao } from './entities/locacao.entity';
import { Filme } from '../filmes/entities/filme.entity';
import { Cliente } from '../clientes/entities/cliente.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Locacao, Filme, Cliente])],
  controllers: [LocacoesController],
  providers: [LocacoesService],
})
export class LocacoesModule {}

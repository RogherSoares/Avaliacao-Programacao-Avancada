import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientesService } from './clientes.service';
import { ClientesController } from './clientes.controller';
import { Cliente } from './entities/cliente.entity';
import { Locacao } from '../locacoes/entities/locacao.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Cliente, Locacao])],
  controllers: [ClientesController],
  providers: [ClientesService],
})
export class ClientesModule {}

import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { Cliente } from './entities/cliente.entity';
import { Locacao } from '../locacoes/entities/locacao.entity';

@Injectable()
export class ClientesService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clientesRepository: Repository<Cliente>,
    @InjectRepository(Locacao)
    private readonly locacoesRepository: Repository<Locacao>,
  ) {}

  async create(createClienteDto: CreateClienteDto) {
    const cliente = this.clientesRepository.create(createClienteDto);
    return this.clientesRepository.save(cliente);
  }

  findAll() {
    return this.clientesRepository.find({
      order: { cliente: 'ASC' },
    });
  }

  async findOne(id: string) {
    const cliente = await this.clientesRepository.findOne({
      where: { cliente: id },
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente ${id} nao encontrado.`);
    }

    return cliente;
  }

  async update(id: string, updateClienteDto: UpdateClienteDto) {
    const cliente = await this.findOne(id);
    const atualizado = this.clientesRepository.merge(cliente, updateClienteDto);
    return this.clientesRepository.save(atualizado);
  }

  async remove(id: string) {
    const cliente = await this.findOne(id);
    const locacoesRelacionadas = await this.locacoesRepository.count({
      where: { cliente: { cliente: id } },
    });

    if (locacoesRelacionadas > 0) {
      throw new BadRequestException(
        `Nao e possivel remover o cliente ${id} porque existe locacao vinculada.`,
      );
    }

    await this.clientesRepository.remove(cliente);
    return { deleted: true };
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateLocacaoDto } from './dto/create-locacao.dto';
import { UpdateLocacaoDto } from './dto/update-locacao.dto';
import { Locacao } from './entities/locacao.entity';
import { Filme } from '../filmes/entities/filme.entity';
import { Cliente } from '../clientes/entities/cliente.entity';

@Injectable()
export class LocacoesService {
  constructor(
    @InjectRepository(Locacao)
    private readonly locacoesRepository: Repository<Locacao>,
    @InjectRepository(Filme)
    private readonly filmesRepository: Repository<Filme>,
    @InjectRepository(Cliente)
    private readonly clientesRepository: Repository<Cliente>,
  ) {}

  async create(createLocacaoDto: CreateLocacaoDto) {
    const {
      filme: filmeId,
      cliente: clienteId,
      emissao,
      devolucao,
      valor,
      ...rest
    } = createLocacaoDto;

    const filme = await this.filmesRepository.findOne({
      where: { filme: filmeId },
    });

    if (!filme) {
      throw new NotFoundException(`Filme ${filmeId} nao encontrado.`);
    }

    const cliente = await this.clientesRepository.findOne({
      where: { cliente: clienteId },
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente ${clienteId} nao encontrado.`);
    }

    const locacao = this.locacoesRepository.create({
      ...rest,
      filme,
      cliente,
      emissao: new Date(emissao),
      devolucao: devolucao ? new Date(devolucao) : undefined,
      valor: valor.toFixed(2),
    });

    return this.locacoesRepository.save(locacao);
  }

  findAll() {
    return this.locacoesRepository.find({
      order: { locacao: 'ASC' },
    });
  }

  async findOne(id: number) {
    const locacao = await this.locacoesRepository.findOne({
      where: { locacao: id },
    });

    if (!locacao) {
      throw new NotFoundException(`Locacao ${id} nao encontrada.`);
    }

    return locacao;
  }

  async update(id: number, updateLocacaoDto: UpdateLocacaoDto) {
    const locacao = await this.findOne(id);
    const {
      filme: filmeId,
      cliente: clienteId,
      emissao,
      devolucao,
      valor,
      ...rest
    } = updateLocacaoDto;

    if (filmeId !== undefined) {
      const filme = await this.filmesRepository.findOne({
        where: { filme: filmeId },
      });

      if (!filme) {
        throw new NotFoundException(`Filme ${filmeId} nao encontrado.`);
      }

      locacao.filme = filme;
    }

    if (clienteId !== undefined) {
      const cliente = await this.clientesRepository.findOne({
        where: { cliente: clienteId },
      });

      if (!cliente) {
        throw new NotFoundException(`Cliente ${clienteId} nao encontrado.`);
      }

      locacao.cliente = cliente;
    }

    const atualizado = this.locacoesRepository.merge(locacao, {
      ...rest,
      emissao: emissao ? new Date(emissao) : locacao.emissao,
      devolucao: devolucao ? new Date(devolucao) : locacao.devolucao,
      valor: valor !== undefined ? valor.toFixed(2) : locacao.valor,
    });

    return this.locacoesRepository.save(atualizado);
  }

  async remove(id: number) {
    const locacao = await this.findOne(id);
    await this.locacoesRepository.remove(locacao);
    return { deleted: true };
  }
}

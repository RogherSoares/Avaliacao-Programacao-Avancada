import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';
import { Filme } from './entities/filme.entity';
import { Estilo } from '../estilos/entities/estilo.entity';
import { Locacao } from '../locacoes/entities/locacao.entity';

@Injectable()
export class FilmesService {
  constructor(
    @InjectRepository(Filme)
    private readonly filmesRepository: Repository<Filme>,
    @InjectRepository(Estilo)
    private readonly estilosRepository: Repository<Estilo>,
    @InjectRepository(Locacao)
    private readonly locacoesRepository: Repository<Locacao>,
  ) {}

  async create(createFilmeDto: CreateFilmeDto) {
    const { estilo: estiloId, ...dadosFilme } = createFilmeDto;
    const estilo = await this.estilosRepository.findOne({
      where: { estilo: estiloId },
    });

    if (!estilo) {
      throw new NotFoundException(`Estilo ${estiloId} nao encontrado.`);
    }

    const filme = this.filmesRepository.create({
      ...dadosFilme,
      estilo,
    });

    return this.filmesRepository.save(filme);
  }

  findAll() {
    return this.filmesRepository.find({
      order: { filme: 'ASC' },
    });
  }

  async findOne(id: number) {
    const filme = await this.filmesRepository.findOne({
      where: { filme: id },
    });

    if (!filme) {
      throw new NotFoundException(`Filme ${id} nao encontrado.`);
    }

    return filme;
  }

  async update(id: number, updateFilmeDto: UpdateFilmeDto) {
    const filme = await this.findOne(id);
    const { estilo: estiloId, ...dadosFilme } = updateFilmeDto;

    if (estiloId !== undefined) {
      const estilo = await this.estilosRepository.findOne({
        where: { estilo: estiloId },
      });

      if (!estilo) {
        throw new NotFoundException(`Estilo ${estiloId} nao encontrado.`);
      }

      filme.estilo = estilo;
    }

    const atualizado = this.filmesRepository.merge(filme, dadosFilme);
    return this.filmesRepository.save(atualizado);
  }

  async remove(id: number) {
    const filme = await this.findOne(id);

    const locacoesRelacionadas = await this.locacoesRepository.count({
      where: { filme: { filme: id } },
    });

    if (locacoesRelacionadas > 0) {
      throw new BadRequestException(
        `Nao e possivel remover o filme ${id} porque existe locacao vinculada.`,
      );
    }

    await this.filmesRepository.remove(filme);
    return { deleted: true };
  }
}

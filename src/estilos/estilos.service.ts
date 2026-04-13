import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEstiloDto } from './dto/create-estilo.dto';
import { UpdateEstiloDto } from './dto/update-estilo.dto';
import { Estilo } from './entities/estilo.entity';
import { Filme } from '../filmes/entities/filme.entity';

@Injectable()
export class EstilosService {
  constructor(
    @InjectRepository(Estilo)
    private readonly estilosRepository: Repository<Estilo>,
    @InjectRepository(Filme)
    private readonly filmesRepository: Repository<Filme>,
  ) {}

  async create(createEstiloDto: CreateEstiloDto) {
    const estilo = this.estilosRepository.create(createEstiloDto);
    return this.estilosRepository.save(estilo);
  }

  findAll() {
    return this.estilosRepository.find({
      order: { estilo: 'ASC' },
    });
  }

  async findOne(id: number) {
    const estilo = await this.estilosRepository.findOne({
      where: { estilo: id },
    });

    if (!estilo) {
      throw new NotFoundException(`Estilo ${id} nao encontrado.`);
    }

    return estilo;
  }

  async update(id: number, updateEstiloDto: UpdateEstiloDto) {
    const estilo = await this.findOne(id);
    const atualizado = this.estilosRepository.merge(estilo, updateEstiloDto);
    return this.estilosRepository.save(atualizado);
  }

  async remove(id: number) {
    const estilo = await this.findOne(id);
    const filmesRelacionados = await this.filmesRepository.count({
      where: {
        estilo: { estilo: id },
      },
    });

    if (filmesRelacionados > 0) {
      throw new BadRequestException(
        `Nao e possivel remover o estilo ${id} porque existe filme vinculado.`,
      );
    }

    await this.estilosRepository.remove(estilo);
    return { deleted: true };
  }
}

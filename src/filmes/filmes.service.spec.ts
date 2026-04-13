import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { FilmesService } from './filmes.service';
import { Filme } from './entities/filme.entity';
import { Estilo } from '../estilos/entities/estilo.entity';
import { Locacao } from '../locacoes/entities/locacao.entity';

describe('FilmesService', () => {
  let service: FilmesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FilmesService,
        { provide: getRepositoryToken(Filme), useValue: {} },
        { provide: getRepositoryToken(Estilo), useValue: {} },
        { provide: getRepositoryToken(Locacao), useValue: {} },
      ],
    }).compile();

    service = module.get<FilmesService>(FilmesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

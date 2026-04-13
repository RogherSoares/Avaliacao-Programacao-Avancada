import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { EstilosService } from './estilos.service';
import { Estilo } from './entities/estilo.entity';
import { Filme } from '../filmes/entities/filme.entity';

describe('EstilosService', () => {
  let service: EstilosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EstilosService,
        { provide: getRepositoryToken(Estilo), useValue: {} },
        { provide: getRepositoryToken(Filme), useValue: {} },
      ],
    }).compile();

    service = module.get<EstilosService>(EstilosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

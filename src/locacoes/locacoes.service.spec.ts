import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { LocacoesService } from './locacoes.service';
import { Locacao } from './entities/locacao.entity';
import { Filme } from '../filmes/entities/filme.entity';
import { Cliente } from '../clientes/entities/cliente.entity';

describe('LocacoesService', () => {
  let service: LocacoesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LocacoesService,
        { provide: getRepositoryToken(Locacao), useValue: {} },
        { provide: getRepositoryToken(Filme), useValue: {} },
        { provide: getRepositoryToken(Cliente), useValue: {} },
      ],
    }).compile();

    service = module.get<LocacoesService>(LocacoesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

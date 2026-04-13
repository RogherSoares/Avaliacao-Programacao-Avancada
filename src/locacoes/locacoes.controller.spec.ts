import { Test, TestingModule } from '@nestjs/testing';
import { LocacoesController } from './locacoes.controller';
import { LocacoesService } from './locacoes.service';

describe('LocacoesController', () => {
  let controller: LocacoesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LocacoesController],
      providers: [
        {
          provide: LocacoesService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<LocacoesController>(LocacoesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

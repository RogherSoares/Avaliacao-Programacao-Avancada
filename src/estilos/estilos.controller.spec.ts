import { Test, TestingModule } from '@nestjs/testing';
import { EstilosController } from './estilos.controller';
import { EstilosService } from './estilos.service';

describe('EstilosController', () => {
  let controller: EstilosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EstilosController],
      providers: [
        {
          provide: EstilosService,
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

    controller = module.get<EstilosController>(EstilosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

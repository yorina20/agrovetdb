import { Test, TestingModule } from '@nestjs/testing';
import { ExitdetailController } from './exitdetail.controller';
import { ExitdetailService } from './exitdetail.service';

describe('ExitdetailController', () => {
  let controller: ExitdetailController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ExitdetailController],
      providers: [ExitdetailService],
    }).compile();

    controller = module.get<ExitdetailController>(ExitdetailController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

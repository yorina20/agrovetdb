import { Test, TestingModule } from '@nestjs/testing';
import { ExitdetailService } from './exitdetail.service';

describe('ExitdetailService', () => {
  let service: ExitdetailService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ExitdetailService],
    }).compile();

    service = module.get<ExitdetailService>(ExitdetailService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

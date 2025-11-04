import { Test, TestingModule } from '@nestjs/testing';
import { ProductpresentationService } from './productpresentation.service';

describe('ProductpresentationService', () => {
  let service: ProductpresentationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductpresentationService],
    }).compile();

    service = module.get<ProductpresentationService>(ProductpresentationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

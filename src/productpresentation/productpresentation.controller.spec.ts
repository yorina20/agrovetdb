import { Test, TestingModule } from '@nestjs/testing';
import { ProductpresentationController } from './productpresentation.controller';
import { ProductpresentationService } from './productpresentation.service';

describe('ProductpresentationController', () => {
  let controller: ProductpresentationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductpresentationController],
      providers: [ProductpresentationService],
    }).compile();

    controller = module.get<ProductpresentationController>(ProductpresentationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

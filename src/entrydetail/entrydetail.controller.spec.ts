import { Test, TestingModule } from '@nestjs/testing';
import { EntrydetailController } from './entrydetail.controller';
import { EntrydetailService } from './entrydetail.service';

describe('EntrydetailController', () => {
  let controller: EntrydetailController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EntrydetailController],
      providers: [EntrydetailService],
    }).compile();

    controller = module.get<EntrydetailController>(EntrydetailController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

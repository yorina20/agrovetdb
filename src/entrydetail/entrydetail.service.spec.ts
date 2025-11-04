import { Test, TestingModule } from '@nestjs/testing';
import { EntrydetailService } from './entrydetail.service';

describe('EntrydetailService', () => {
  let service: EntrydetailService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EntrydetailService],
    }).compile();

    service = module.get<EntrydetailService>(EntrydetailService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

import { Test, TestingModule } from '@nestjs/testing';
import { PropertiesService } from '../properties.service';
import { Repository } from 'typeorm';
import { Property } from '../entities/property.entity';
import { getRepositoryToken } from '@nestjs/typeorm';

describe('PropertiesService', () => {
  let service: PropertiesService;
  let repository: Repository<Property>

  beforeEach(async () => {
    const mockRepository = {
      find: jest.fn().mockResolvedValue([]),
    }
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PropertiesService,
        {
        provide: getRepositoryToken(Property),
        useValue: mockRepository
        },
      ],
      
    }).compile();

    service = module.get<PropertiesService>(PropertiesService);
    repository = module.get<Repository<Property>>(getRepositoryToken(Property));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // findAll
  describe('FindAll', () => {
    it('should return an array of properties', async () => {
      const result = await service.findAll();
      expect(result).toEqual([]);
    })
  })
});

import { Test, TestingModule } from '@nestjs/testing';
import { PropertiesController } from '../properties.controller';
import { PropertiesService } from '../properties.service';
import { CreatePropertyDto } from '../dto/create-property.dto';
import { UpdatePropertyDto } from '../dto/update-property.dto';
import { Property } from '../entities/property.entity';

describe('PropertiesController', () => {
  let controller: PropertiesController;
  let service: PropertiesService;

  beforeEach(async () => {
    const mockPropertiesService = {
      findAll: jest.fn().mockResolvedValue([]),
      create: jest.fn().mockImplementation((createPropertyDto) =>
        Promise.resolve({ id: Date.now(), ...createPropertyDto })
      ),
      update: jest.fn().mockImplementation((id: number, updatePropertyDto: UpdatePropertyDto) =>
        Promise.resolve({ id, ...updatePropertyDto }),
      ),
      remove: jest.fn().mockImplementation((id: number) =>
        Promise.resolve({ id }),
      ),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [PropertiesController],
      providers: [
        {
          provide: PropertiesService,
          useValue: mockPropertiesService, // Use the mock service with the create method
        },
      ],
    }).compile();

    controller = module.get<PropertiesController>(PropertiesController);
    service = module.get<PropertiesService>(PropertiesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  //findAll
  describe('findAll', () => {
    it('should return array of properties', async () => {
      const result = await controller.findAll();
      expect(result).toEqual([]);
    })
  })

  // create
  describe('create', () => {
    it('should create a property', async () => {
      const createPropertyDto: CreatePropertyDto = {
        name: 'New Property',
        description: 'New Description',
        location: 'New Location',
        imageUrl: 'http://example.com/image.jpg',
        unitsAvailable: 5,
        hasWifi: true,
        hasLaundry: false,
       
      };

      const result = await controller.create(createPropertyDto);
      expect(result).toBeDefined();
      expect(result.name).toEqual(createPropertyDto.name);
      expect(service.create).toHaveBeenCalledWith(createPropertyDto);
    })
  })

  // update
  describe('update', () => {
    it('should update a property', async () => {
      const updatePropertyDto: UpdatePropertyDto = {
        name: 'Updated Property',
      };

      const result = await controller.update(1, updatePropertyDto);
      expect(result).toBeDefined();
      expect(result.id).toEqual(1);
      expect(result.name).toEqual(updatePropertyDto.name);
      expect(service.update).toHaveBeenCalledWith(1, updatePropertyDto);
    });
  });

  // remove
  describe('remove', () => {
      it('should remove a property', async () => {
          const mockProperty = {
              id: 1,
              name: 'Test Property',
              description: 'Test Description',
              location: 'Test Location',
              imageUrl: 'http://example.com/image.jpg',
              unitsAvailable: 5,
              hasWifi: true,
              hasLaundry: false,
          };

          // Mockeamos la función remove del servicio
          (service.remove as jest.Mock).mockResolvedValue(mockProperty);

          const result = await controller.remove(1);

          expect(result).toEqual(mockProperty);
          expect(service.remove).toHaveBeenCalledWith(1);
      });
  });


});

import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { ProvidersService } from './providers.service';
import { Provider } from './provider.entity';

@Controller('providers')
export class ProvidersController {
  constructor(private readonly providersService: ProvidersService) {}

  // GET /providers/:id
  @Get(':id')
  async getById(@Param('id') id: number): Promise<Provider | null> {
    return this.providersService.findById(id);
  }

  // GET /providers
  @Get()
  async getAll(): Promise<Provider[]> {
    return this.providersService.findAll();
  }

  // POST /providers
  @Post()
  async create(@Body() providerData: Partial<Provider>): Promise<Provider> {
    return this.providersService.create(providerData);
  }
}

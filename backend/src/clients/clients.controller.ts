import { Controller, Get, Param, Post, Body, Query } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { Client } from './client.entity';

@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  // GET /clients/config?domain=xxx
  @Get('config')
  async getConfig(@Query('domain') domain: string): Promise<Client | null> {
    return this.clientsService.findByDomain(domain);
  }

  // GET /clients/domain/:domain
  @Get('domain/:domain')
  async getByDomain(@Param('domain') domain: string): Promise<Client | null> {
    return this.clientsService.findByDomain(domain);
  }

  // GET /clients/:id
  @Get(':id')
  async getById(@Param('id') id: number): Promise<Client | null> {
    return this.clientsService.findById(id);
  }

  // GET /clients
  @Get()
  async getAll(): Promise<Client[]> {
    return this.clientsService.findAll();
  }

  // POST /clients
  @Post()
  async create(@Body() clientData: Partial<Client>): Promise<Client> {
    return this.clientsService.create(clientData);
  }
}

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from './client.entity';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(Client)
    private clientsRepository: Repository<Client>,
  ) {}

  // Buscar cliente pelo domínio (usado para identificar qual cliente está acessando)
  async findByDomain(domain: string): Promise<Client | null> {
    return this.clientsRepository.findOne({
      where: { domain, is_active: true },
      relations: ['clientProviders', 'clientProviders.provider'],
    });
  }

  // Buscar cliente pelo ID
  async findById(id: number): Promise<Client | null> {
    return this.clientsRepository.findOne({
      where: { id, is_active: true },
      relations: ['clientProviders', 'clientProviders.provider'],
    });
  }

  // Buscar todos os clientes
  async findAll(): Promise<Client[]> {
    return this.clientsRepository.find({
      where: { is_active: true },
      relations: ['clientProviders', 'clientProviders.provider'],
    });
  }

  // Criar um novo cliente
  async create(clientData: Partial<Client>): Promise<Client> {
    const client = this.clientsRepository.create(clientData);
    return this.clientsRepository.save(client);
  }

  // Atualizar um cliente
  async update(id: number, clientData: Partial<Client>): Promise<Client | null> {
    await this.clientsRepository.update(id, clientData);
    return this.findById(id);
  }
}

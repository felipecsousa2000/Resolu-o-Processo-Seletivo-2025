import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Provider } from './provider.entity';

@Injectable()
export class ProvidersService {
  constructor(
    @InjectRepository(Provider)
    private providersRepository: Repository<Provider>,
  ) {}

  // Buscar fornecedor pelo ID
  async findById(id: number): Promise<Provider | null> {
    return this.providersRepository.findOne({
      where: { id, is_active: true },
    });
  }

  // Buscar todos os fornecedores
  async findAll(): Promise<Provider[]> {
    return this.providersRepository.find({
      where: { is_active: true },
    });
  }

  // Criar um novo fornecedor
  async create(providerData: Partial<Provider>): Promise<Provider> {
    const provider = this.providersRepository.create(providerData);
    return this.providersRepository.save(provider);
  }
}

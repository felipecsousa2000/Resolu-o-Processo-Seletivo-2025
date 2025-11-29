import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import axios from 'axios';
import { Client } from '../clients/client.entity';
import { ClientProvider } from '../client-providers/client-provider.entity';

interface Product {
  id?: string | number;
  name?: string;
  description?: string;
  price?: string | number;
  imageUrl?: string;
  category?: string;
  [key: string]: any;
}

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(ClientProvider)
    private clientProviderRepository: Repository<ClientProvider>,
  ) {}

  // Buscar produtos do cliente com filtro e paginação
  async getProductsByClient(client: Client, search?: string, page?: number) {
    // Buscar quais fornecedores esse cliente tem acesso
    const clientProviders = await this.clientProviderRepository.find({
      where: { client_id: client.id, is_active: true },
      relations: ['provider'],
    });

    const allProducts: Product[] = [];

    // Para cada fornecedor, fazer uma requisição HTTP
    for (const cp of clientProviders) {
      try {
        const providerProducts = await this.fetchProductsFromProvider(
          cp.provider.base_url,
        );
        allProducts.push(...providerProducts);
      } catch (error) {
        console.error(
          `Erro ao buscar do fornecedor ${cp.provider.name}:`,
          error instanceof Error ? error.message : 'Erro desconhecido',
        );
      }
    }

    // Filtrar por termo de busca
    let filteredProducts = allProducts;
    if (search) {
      filteredProducts = allProducts.filter(
        (product) =>
          product.name?.toLowerCase().includes(search.toLowerCase()) ||
          product.description?.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // Aplicar paginação
    const pageSize = 10;
    const pageNum = page || 1;
    const start = (pageNum - 1) * pageSize;
    const end = start + pageSize;

    return {
      data: filteredProducts.slice(start, end),
      total: filteredProducts.length,
      page: pageNum,
      pageSize,
      totalPages: Math.ceil(filteredProducts.length / pageSize),
    };
  }

  // Buscar um produto específico pelo ID
  async getProductById(client: Client, productId: string) {
    const clientProviders = await this.clientProviderRepository.find({
      where: { client_id: client.id, is_active: true },
      relations: ['provider'],
    });

    for (const cp of clientProviders) {
      try {
        const response = await axios.get(
          `${cp.provider.base_url}/${productId}`,
        );
        return this.normalizeProduct(response.data);
      } catch (error) {
        // Continuar para o próximo fornecedor
      }
    }

    return null;
  }

  // Fazer requisição HTTP para o fornecedor
  private async fetchProductsFromProvider(baseUrl: string): Promise<Product[]> {
    try {
      const response = await axios.get(baseUrl);
      const products = response.data || [];
      
      // Normalizar cada produto para ter a mesma estrutura
      return products.map((product: any) => this.normalizeProduct(product));
    } catch (error) {
      console.error(
        `Erro ao buscar de ${baseUrl}:`,
        error instanceof Error ? error.message : 'Erro desconhecido',
      );
      return [];
    }
  }

  // Normalizar produto para estrutura padrão
  private normalizeProduct(product: any): Product {
    // Brazilian Provider usa: nome, descricao, preco, imagem, categoria
    // European Provider usa: name, description, price, gallery, details
    
    const normalized: Product = {
      id: product.id,
      name: product.name || product.nome || 'Produto sem nome',
      description: product.description || product.descricao || 'Sem descrição',
      price: product.price || product.preco || '0',
      category: product.category || product.categoria || product.details?.adjective || 'Geral',
      imageUrl: this.getImageUrl(product),
    };

    return normalized;
  }

  // Extrair URL da imagem de diferentes formatos
  private getImageUrl(product: any): string {
    // Brazilian Provider: campo 'imagem'
    if (product.imagem) {
      return product.imagem;
    }
    
    // European Provider: campo 'gallery' (array)
    if (product.gallery && Array.isArray(product.gallery) && product.gallery.length > 0) {
      return product.gallery[0];
    }
    
    // Fallback
    return 'https://via.placeholder.com/300x300?text=Sem+Imagem';
  }
}

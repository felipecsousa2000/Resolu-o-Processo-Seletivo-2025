import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { ClientsService } from '../clients/clients.service';

@Injectable()
export class ClientMiddleware implements NestMiddleware {
  constructor(private clientsService: ClientsService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    // Extrair o domínio do header 'host'
    // Ex: 'devnology.com:3000' -> 'devnology.com'
    const host = req.get('host');
    const domain = host ? host.split(':')[0] : null;

    if (domain) {
      // Buscar o cliente no banco de dados
      const client = await this.clientsService.findByDomain(domain);
      if (client) {
        // Adicionar o cliente ao objeto da requisição
        (req as any).client = client;
      }
    }

    next();
  }
}

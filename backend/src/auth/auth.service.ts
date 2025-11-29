import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { ClientsService } from '../clients/clients.service';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private clientsService: ClientsService,
  ) {}

  // Fazer login
  async login(username: string, password: string, domain: string) {
    this.logger.log(`Tentativa de login - Username: ${username}, Domain: ${domain}`);

    // Buscar o usuário pelo username
    const user = await this.usersService.findByUsername(username);

    if (!user) {
      this.logger.warn(`Usuário não encontrado: ${username}`);
      throw new UnauthorizedException('Usuário ou senha inválidos');
    }

    // Validar a senha
    const isPasswordValid = await this.usersService.validatePassword(
      password,
      user.password_hash,
    );

    if (!isPasswordValid) {
      this.logger.warn(`Senha inválida para usuário: ${username}`);
      throw new UnauthorizedException('Usuário ou senha inválidos');
    }

    // Buscar o cliente
    const client = await this.clientsService.findById(user.client_id);

    if (!client) {
      this.logger.error(`Cliente não encontrado para user.client_id: ${user.client_id}`);
      throw new UnauthorizedException('Cliente não encontrado');
    }

    // Validação flexível de domínio
    // Aceita: localhost, 127.0.0.1, ou o domínio exato do cliente
    const isValidDomain = 
      domain === client.domain || 
      domain === 'localhost' || 
      domain === '127.0.0.1' ||
      (client.domain === 'localhost' && (domain === '127.0.0.1' || domain.startsWith('localhost')));

    if (!isValidDomain) {
      this.logger.warn(
        `Domínio não corresponde - Esperado: ${client.domain}, Recebido: ${domain}`
      );
      throw new UnauthorizedException(
        `Domínio do cliente não corresponde. Esperado: ${client.domain}, Recebido: ${domain}`
      );
    }

    this.logger.log(`Login bem-sucedido para usuário: ${username}`);

    // Gerar o JWT
    const payload = { sub: user.id, username: user.username };
    const access_token = this.jwtService.sign(payload);

    return {
      access_token,
      user: {
        id: user.id,
        username: user.username,
        client_id: user.client_id,
      },
      client: {
        id: client.id,
        name: client.name,
        domain: client.domain,
        primary_color: client.primary_color,
        secondary_color: client.secondary_color,
        logo_url: client.logo_url,
      },
    };
  }

  // Registrar um novo usuário
  async register(
    username: string,
    password: string,
    client_id: number,
  ) {
    const user = await this.usersService.create({
      username,
      password_hash: password,
      client_id,
      role: 'user',
    });

    return {
      id: user.id,
      username: user.username,
      client_id: user.client_id,
    };
  }
}

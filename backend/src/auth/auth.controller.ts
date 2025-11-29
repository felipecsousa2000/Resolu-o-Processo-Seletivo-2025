import { Controller, Post, Body, Headers, Logger, Req } from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(private readonly authService: AuthService) {}

  // POST /auth/login
  @Post('login')
  async login(
    @Body() body: { username: string; password: string },
    @Headers('host') host: string | undefined,
    @Req() req: Request,
  ) {
    // Log para debug
    this.logger.log(`Login request - Username: ${body.username}`);
    this.logger.log(`Host header: ${host}`);
    this.logger.log(`Request hostname: ${req.hostname}`);
    this.logger.log(`Request headers: ${JSON.stringify(req.headers)}`);

    // Extrair o domínio do header 'host' ou usar hostname da requisição
    // Ex: 'devnology.com:3000' -> 'devnology.com'
    let domain = 'localhost'; // Valor padrão

    if (host) {
      domain = host.split(':')[0];
    } else if (req.hostname) {
      domain = req.hostname;
    } else if (req.headers.host) {
      domain = (req.headers.host as string).split(':')[0];
    }

    this.logger.log(`Domain extracted: ${domain}`);

    return this.authService.login(body.username, body.password, domain);
  }

  // POST /auth/register
  @Post('register')
  async register(
    @Body() body: { username: string; password: string; client_id: number },
  ) {
    return this.authService.register(
      body.username,
      body.password,
      body.client_id,
    );
  }
}

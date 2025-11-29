// backend/src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CONFIGURAÇÃO DE CORS
  app.enableCors({
    // Permite qualquer origem (para desenvolvimento)
    origin: true,
    // Ou especifique as origens exatas:
    // origin: ['http://localhost:8080', 'http://localhost:8000'],
    credentials: true,
  });

  await app.listen(3000);
}
bootstrap();

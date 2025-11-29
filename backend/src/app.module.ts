import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Client } from './clients/client.entity';
import { Provider } from './providers/provider.entity';
import { ClientProvider } from './client-providers/client-provider.entity';
import { User } from './users/user.entity';
import { ClientsModule } from './clients/clients.module';
import { ProvidersModule } from './providers/providers.module';
import { UsersModule } from './users/users.module';
import { ClientProvidersModule } from './client-providers/client-providers.module';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { ClientMiddleware } from './middleware/client.middleware';

@Module({
  imports: [
    // Configuração do TypeORM com SQLite
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'ecommerce.db',
      entities: [Client, Provider, ClientProvider, User],
      synchronize: true,
    }),
    // Importar as entidades para uso nos serviços
    TypeOrmModule.forFeature([Client, Provider, ClientProvider, User]),
    // Configuração do JWT para autenticação
    JwtModule.register({
      secret: 'your-secret-key',
      signOptions: { expiresIn: '24h' },
    }),
    // Passport para estratégia de autenticação
    PassportModule,
    // Importar todos os módulos
    ClientsModule,
    ProvidersModule,
    UsersModule,
    ClientProvidersModule,
    AuthModule,
    ProductsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(ClientMiddleware).forRoutes('*');
  }
}

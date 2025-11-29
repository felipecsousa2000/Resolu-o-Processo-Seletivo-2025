import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientProvider } from './client-provider.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ClientProvider])],
})
export class ClientProvidersModule {}

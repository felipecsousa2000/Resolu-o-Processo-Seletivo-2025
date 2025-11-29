import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientProvider } from '../client-providers/client-provider.entity';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ClientProvider])],
  providers: [ProductsService],
  controllers: [ProductsController],
})
export class ProductsModule {}

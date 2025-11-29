import { Controller, Get, Param, Query, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // GET /products?search=termo&page=1
  @Get()
  @UseGuards(JwtAuthGuard)
  async getProducts(
    @Request() req: any,
    @Query('search') search?: string,
    @Query('page') page?: string,
  ): Promise<any> {
    const client = (req as any).client;
    const pageNum = page ? parseInt(page) : 1;
    return this.productsService.getProductsByClient(client, search, pageNum);
  }

  // GET /products/:id
  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async getProductById(@Request() req: any, @Param('id') id: string): Promise<any> {
    const client = (req as any).client;
    return this.productsService.getProductById(client, id);
  }
}

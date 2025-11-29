import '../config/api_config.dart';
import '../models/product.dart';
import 'api_service.dart';

class ProductService {
  final ApiService _apiService;

  ProductService(this._apiService);

  /// Busca todos os produtos
  Future<List<Product>> getProducts({
    String? search,
    int? page,
  }) async {
    try {
      final queryParams = <String, dynamic>{};

      if (search != null && search.isNotEmpty) {
        queryParams['search'] = search;
      }
      if (page != null) {
        queryParams['page'] = page;
      }

      final response = await _apiService.get(
        ApiConfig.productsEndpoint,
        queryParameters: queryParams,
      );

      if (response.statusCode == 200) {
        // A resposta agora vem em formato paginado: {data: [...], total: X, page: Y}
        final responseData = response.data;
        
        // Se a resposta for uma lista direta (fallback)
        if (responseData is List) {
          return responseData.map((json) => Product.fromJson(json)).toList();
        }
        
        // Se for um objeto com paginação
        if (responseData is Map<String, dynamic> && responseData['data'] != null) {
          final List<dynamic> data = responseData['data'];
          return data.map((json) => Product.fromJson(json)).toList();
        }
        
        return [];
      }
      return [];
    } catch (e) {
      print('Erro ao buscar produtos: $e');
      return [];
    }
  }

  /// Busca um produto específico por ID
  Future<Product?> getProductById(String id) async {
    try {
      final response = await _apiService.get(
        '${ApiConfig.productsEndpoint}/$id',
      );

      if (response.statusCode == 200) {
        final data = response.data;
        return Product.fromJson(data);
      }
      return null;
    } catch (e) {
      print('Erro ao buscar produto: $e');
      return null;
    }
  }
}

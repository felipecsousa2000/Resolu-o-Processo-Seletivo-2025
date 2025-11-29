import 'package:flutter/material.dart';
import '../models/product.dart';
import '../services/product_service.dart';

class ProductProvider extends ChangeNotifier {
  final ProductService _productService;
  List<Product> _products = [];
  List<Product> _filteredProducts = [];
  bool _isLoading = false;
  String? _error;
  String? _selectedCategory;

  ProductProvider(this._productService);

  List<Product> get products =>
      _filteredProducts.isEmpty && _selectedCategory == null
      ? _products
      : _filteredProducts;
  bool get isLoading => _isLoading;
  String? get error => _error;
  String? get selectedCategory => _selectedCategory;

  /// Carrega todos os produtos
  Future<void> loadProducts() async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _products = await _productService.getProducts();
      _filteredProducts = [];
      _selectedCategory = null;
    } catch (e) {
      _error = 'Erro ao carregar produtos: $e';
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  /// Filtra produtos por categoria
  void filterByCategory(String? category) {
    _selectedCategory = category;

    if (category == null) {
      _filteredProducts = [];
    } else {
      _filteredProducts = _products
          .where((product) => product.category == category)
          .toList();
    }
    
    notifyListeners();
  }

  /// Busca um produto por ID
  Future<Product?> getProductById(String id) async {
    try {
      return await _productService.getProductById(id);
    } catch (e) {
      _error = 'Erro ao buscar produto: $e';
      notifyListeners();
      return null;
    }
  }

  /// Obtém lista de categorias únicas
  List<String> getCategories() {
    final categories = _products.map((p) => p.category).toSet().toList();
    categories.sort();
    return categories;
  }

  /// Limpa o erro
  void clearError() {
    _error = null;
    notifyListeners();
  }
}

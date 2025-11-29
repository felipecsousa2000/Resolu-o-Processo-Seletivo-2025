class Product {
  final String id;
  final String name;
  final String description;
  final double price;
  final String? imageUrl;
  final String category;
  final int stock;
  final String? providerId;

  Product({
    required this.id,
    required this.name,
    required this.description,
    required this.price,
    this.imageUrl,
    required this.category,
    this.stock = 0,
    this.providerId,
  });

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: json['id']?.toString() ?? '',
      name: json['name']?.toString() ?? 'Produto sem nome',
      description: json['description']?.toString() ?? 'Sem descrição',
      price: _parsePrice(json['price']),
      imageUrl: json['imageUrl'] ?? json['image_url'],
      category: json['category']?.toString() ?? 'Geral',
      stock: json['stock'] ?? 0,
      providerId: json['provider_id']?.toString(),
    );
  }

  static double _parsePrice(dynamic price) {
    if (price == null) return 0.0;
    if (price is num) return price.toDouble();
    if (price is String) {
      try {
        return double.parse(price);
      } catch (e) {
        return 0.0;
      }
    }
    return 0.0;
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'description': description,
      'price': price,
      'imageUrl': imageUrl,
      'category': category,
      'stock': stock,
      'provider_id': providerId,
    };
  }
}

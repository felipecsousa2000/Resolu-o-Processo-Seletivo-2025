class ClientConfig {
  final int id;
  final String name;
  final String domain;
  final String primaryColor;
  final String secondaryColor;
  final String? logoUrl;
  final bool isActive;

  ClientConfig({
    required this.id,
    required this.name,
    required this.domain,
    required this.primaryColor,
    required this.secondaryColor,
    this.logoUrl,
    required this.isActive,
  });

  factory ClientConfig.fromJson(Map<String, dynamic> json) {
    return ClientConfig(
      id: json['id'] as int,
      name: json['name'] as String,
      domain: json['domain'] as String,
      primaryColor: json['primary_color'] as String,
      secondaryColor: json['secondary_color'] as String,
      logoUrl: json['logo_url'] as String?,
      isActive: json['is_active'] as bool,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'domain': domain,
      'primary_color': primaryColor,
      'secondary_color': secondaryColor,
      'logo_url': logoUrl,
      'is_active': isActive,
    };
  }
}

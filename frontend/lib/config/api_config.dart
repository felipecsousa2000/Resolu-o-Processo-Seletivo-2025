class ApiConfig {
  // URL base da API - ajuste conforme necessário
  static const String baseUrl = 'http://localhost:3000';
  
  // Endpoints
  static const String clientConfigEndpoint = '/clients/config';
  static const String loginEndpoint = '/auth/login';
  static const String productsEndpoint = '/products';
  
  // Timeouts
  static const Duration connectionTimeout = Duration(seconds: 30);
  static const Duration receiveTimeout = Duration(seconds: 30);
  
  // Headers padrão
  static Map<String, String> get defaultHeaders => {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };
}

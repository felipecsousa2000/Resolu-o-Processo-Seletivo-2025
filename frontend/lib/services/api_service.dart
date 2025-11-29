import 'package:dio/dio.dart';
import 'package:logger/logger.dart';
import '../config/api_config.dart';

class ApiService {
  late final Dio _dio;
  final Logger _logger = Logger();
  String? _authToken;

  ApiService() {
    _dio = Dio(
      BaseOptions(
        baseUrl: ApiConfig.baseUrl,
        connectTimeout: ApiConfig.connectionTimeout,
        receiveTimeout: ApiConfig.receiveTimeout,
        headers: {
          ...ApiConfig.defaultHeaders,
          // Garantir que o header Host seja enviado corretamente
          'Host': Uri.parse(ApiConfig.baseUrl).host,
        },
      ),
    );

    // Interceptor para adicionar token de autenticação e logs
    _dio.interceptors.add(
      InterceptorsWrapper(
        onRequest: (options, handler) {
          if (_authToken != null) {
            options.headers['Authorization'] = 'Bearer $_authToken';
          }
          
          // Log detalhado para debug
          _logger.d('🚀 Request: ${options.method} ${options.path}');
          _logger.d('📦 Headers: ${options.headers}');
          _logger.d('📝 Data: ${options.data}');
          
          return handler.next(options);
        },
        onResponse: (response, handler) {
          _logger.d('✅ Response: ${response.statusCode} ${response.requestOptions.path}');
          _logger.d('📦 Data: ${response.data}');
          return handler.next(response);
        },
        onError: (error, handler) {
          _logger.e('⛔ Error: ${error.response?.statusCode} ${error.message}');
          _logger.e('⛔ Response data: ${error.response?.data}');
          _logger.e('⛔ Request: ${error.requestOptions.method} ${error.requestOptions.path}');
          _logger.e('⛔ Headers: ${error.requestOptions.headers}');
          return handler.next(error);
        },
      ),
    );
  }

  void setAuthToken(String token) {
    _authToken = token;
    _logger.d('🔑 Token set: ${token.substring(0, 20)}...');
  }

  void clearAuthToken() {
    _authToken = null;
    _logger.d('🔓 Token cleared');
  }

  Future<Response> get(String path, {Map<String, dynamic>? queryParameters}) async {
    try {
      return await _dio.get(path, queryParameters: queryParameters);
    } catch (e) {
      _logger.e('GET request failed: $e');
      rethrow;
    }
  }

  Future<Response> post(String path, {dynamic data}) async {
    try {
      return await _dio.post(path, data: data);
    } catch (e) {
      _logger.e('POST request failed: $e');
      rethrow;
    }
  }

  Future<Response> put(String path, {dynamic data}) async {
    try {
      return await _dio.put(path, data: data);
    } catch (e) {
      _logger.e('PUT request failed: $e');
      rethrow;
    }
  }

  Future<Response> delete(String path) async {
    try {
      return await _dio.delete(path);
    } catch (e) {
      _logger.e('DELETE request failed: $e');
      rethrow;
    }
  }
}

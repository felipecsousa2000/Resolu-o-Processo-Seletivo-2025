import 'package:flutter/foundation.dart' show kIsWeb;
import 'dart:html' as html show window;
// ignore_for_file: avoid_web_libraries_in_flutter
import '../config/api_config.dart';
import '../models/client_config.dart';
import 'api_service.dart';

class ClientService {
  final ApiService _apiService;

  ClientService(this._apiService);

  /// Obtém o domínio atual da aplicação
  String getCurrentDomain() {
    if (kIsWeb) {
      // No web, pega o hostname da URL atual
      return html.window.location.hostname ?? 'localhost';
    } else {
      // Para mobile/desktop, retorna um domínio padrão
      return 'localhost';
    }
  }

  /// Busca a configuração do cliente baseado no domínio
  Future<ClientConfig?> getClientConfig() async {
    try {
      final domain = getCurrentDomain();
      
      final response = await _apiService.get(
        ApiConfig.clientConfigEndpoint,
        queryParameters: {'domain': domain},
      );

      if (response.statusCode == 200) {
        return ClientConfig.fromJson(response.data);
      }
      return null;
    } catch (e) {
      // Erro ao buscar configuração do cliente: $e
      return null;
    }
  }

  /// Busca configuração por ID do cliente
  Future<ClientConfig?> getClientConfigById(int clientId) async {
    try {
      final response = await _apiService.get(
        '${ApiConfig.clientConfigEndpoint}/$clientId',
      );

      if (response.statusCode == 200) {
        return ClientConfig.fromJson(response.data);
      }
      return null;
    } catch (e) {
      // Erro ao buscar configuração do cliente por ID: $e
      return null;
    }
  }
}

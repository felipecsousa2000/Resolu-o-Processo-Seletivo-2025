import 'package:flutter/material.dart';
import '../models/client_config.dart';
import '../services/client_service.dart';

class ThemeProvider extends ChangeNotifier {
  final ClientService _clientService;
  ClientConfig? _clientConfig;
  ThemeData _themeData = ThemeData.light();
  bool _isLoading = true;
  String? _error;

  ThemeProvider(this._clientService) {
    _loadClientConfig();
  }

  ClientConfig? get clientConfig => _clientConfig;
  ThemeData get themeData => _themeData;
  bool get isLoading => _isLoading;
  String? get error => _error;

  /// Carrega a configuração do cliente e aplica o tema
  Future<void> _loadClientConfig() async {
    try {
      _isLoading = true;
      _error = null;
      notifyListeners();

      final config = await _clientService.getClientConfig();

      if (config != null) {
        _clientConfig = config;
        _applyTheme(config);
      } else {
        _error = 'Não foi possível carregar a configuração do cliente';
        _applyDefaultTheme();
      }
    } catch (e) {
      _error = 'Erro ao carregar tema: $e';
      _applyDefaultTheme();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  /// Aplica o tema baseado na configuração do cliente
  void _applyTheme(ClientConfig config) {
    final primaryColor = _parseColor(config.primaryColor);
    final secondaryColor = _parseColor(config.secondaryColor);

    _themeData = ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: primaryColor,
        secondary: secondaryColor,
      ),
      appBarTheme: AppBarTheme(
        backgroundColor: primaryColor,
        foregroundColor: Colors.white,
        elevation: 2,
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: primaryColor,
          foregroundColor: Colors.white,
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
        ),
      ),
      cardTheme: CardThemeData(
        elevation: 2,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      ),
      inputDecorationTheme: InputDecorationTheme(
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(8)),
        filled: true,
        fillColor: Colors.grey[50],
      ),
    );
  }

  /// Aplica tema padrão em caso de erro
  void _applyDefaultTheme() {
    _themeData = ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
    );
  }

  /// Converte string hexadecimal para Color
  Color _parseColor(String hexColor) {
    try {
      // Remove o # se existir
      final hex = hexColor.replaceAll('#', '');

      // Adiciona FF (opacidade total) se não tiver
      final colorHex = hex.length == 6 ? 'FF$hex' : hex;

      return Color(int.parse(colorHex, radix: 16));
    } catch (e) {
      // Erro ao converter cor $hexColor: $e
      return Colors.blue; // Cor padrão em caso de erro
    }
  }

  /// Recarrega a configuração do cliente
  Future<void> reload() async {
    await _loadClientConfig();
  }
}

import 'package:flutter/material.dart';
import '../models/user.dart';
import '../services/auth_service.dart';

class AuthProvider extends ChangeNotifier {
  final AuthService _authService;
  User? _user;
  bool _isAuthenticated = false;
  bool _isLoading = false;
  String? _error;

  AuthProvider(this._authService);

  /// Verifica se o usuário está autenticado e configura o token no ApiService
  Future<void> initialize() async {
    _isLoading = true;
    notifyListeners();

    _isAuthenticated = await _authService.isAuthenticated();
    
    _isLoading = false;
    notifyListeners();
  }

  User? get user => _user;
  bool get isAuthenticated => _isAuthenticated;
  bool get isLoading => _isLoading;
  String? get error => _error;



  /// Realiza o login
  Future<bool> login(String username, String password) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final result = await _authService.login(username, password);
      
      if (result['success'] == true) {
        _user = result['user'] as User;
        _isAuthenticated = true;
        _error = null;
        
        _isLoading = false;
        notifyListeners();
        return true;
      } else {
        _error = result['message'] as String?;
        _isAuthenticated = false;
        
        _isLoading = false;
        notifyListeners();
        return false;
      }
    } catch (e) {
      _error = 'Erro ao fazer login: $e';
      _isAuthenticated = false;
      
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  /// Realiza o logout
  Future<void> logout() async {
    await _authService.logout();
    _user = null;
    _isAuthenticated = false;
    _error = null;
    notifyListeners();
  }

  /// Limpa o erro
  void clearError() {
    _error = null;
    notifyListeners();
  }
}

class User {
  final int id;
  final String username;
  final String? role;  // Campo opcional
  final int clientId;

  User({
    required this.id,
    required this.username,
    this.role,  // Não é mais required
    required this.clientId,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'] as int,
      username: json['username'] as String,
      role: json['role'] as String?,  // Pode ser null
      clientId: json['client_id'] as int,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'username': username,
      'role': role,
      'client_id': clientId,
    };
  }
}

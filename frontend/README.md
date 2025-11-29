# E-commerce Whitelabel - Processo Seletivo 2025

Sistema de e-commerce whitelabel desenvolvido com **NestJS** (backend) e **Flutter** (frontend), permitindo que múltiplos clientes utilizem a mesma plataforma com identidades visuais personalizadas.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Arquitetura](#arquitetura)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Executando o Projeto](#executando-o-projeto)
- [Credenciais de Teste](#credenciais-de-teste)
- [Documentação](#documentação)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Funcionalidades](#funcionalidades)
- [Testes](#testes)
- [Troubleshooting](#troubleshooting)

## 🎯 Sobre o Projeto

Este projeto implementa um sistema de e-commerce whitelabel onde:

- **Múltiplos clientes** podem usar a mesma plataforma
- Cada cliente tem sua **identidade visual personalizada** (cores, logo)
- Produtos são agregados de **múltiplos fornecedores externos**
- Sistema de **autenticação JWT** com validação por domínio
- **Frontend responsivo** desenvolvido em Flutter
- **Backend RESTful** desenvolvido em NestJS

### Clientes Configurados

| Cliente | Domínio | Cor Primária | Fornecedores |
|---------|---------|--------------|--------------|
| E-commerce Dev | localhost | Azul (#2196F3) | Brazilian + European |
| Devnology | devnology.com | Verde (#00AA00) | Brazilian |
| In8 | in8.com | Roxo (#800080) | European |

## 🚀 Tecnologias Utilizadas

### Backend
- **NestJS** 10.x - Framework Node.js
- **TypeORM** - ORM para banco de dados
- **SQLite** (better-sqlite3) - Banco de dados
- **JWT** - Autenticação
- **bcryptjs** - Criptografia de senhas
- **Axios** - Cliente HTTP para APIs externas

### Frontend
- **Flutter** 3.x - Framework multiplataforma
- **Provider** - Gerenciamento de estado
- **Dio** - Cliente HTTP
- **flutter_secure_storage** - Armazenamento seguro

## 🏗️ Arquitetura

### Backend (NestJS)

```
src/
├── auth/                 # Módulo de autenticação
├── clients/              # Módulo de clientes (whitelabel)
├── products/             # Módulo de produtos
├── providers/            # Módulo de fornecedores
├── users/                # Módulo de usuários
├── client-providers/     # Relacionamento N:M
├── middleware/           # Middlewares (client detection)
└── seed.ts              # Script de população do banco
```

### Frontend (Flutter)

```
lib/
├── config/              # Configurações
├── models/              # Modelos de dados
├── providers/           # Gerenciamento de estado
├── screens/             # Telas
├── services/            # Serviços (API)
└── widgets/             # Componentes reutilizáveis
```

## 📦 Pré-requisitos

### Backend
- Node.js 18+ ou 22+
- npm ou pnpm

### Frontend
- Flutter SDK 3.0+
- Chrome (para executar no navegador)

## 🔧 Instalação

### 1. Clone o Repositório

```bash
git clone <url-do-repositorio>
cd ecommerce-whitelabel
```

### 2. Instalar Dependências do Backend

```bash
cd backend
npm install
# ou
pnpm install
```

### 3. Instalar Dependências do Frontend

```bash
cd frontend
flutter pub get
```

## ⚙️ Configuração

### Backend

#### 1. Criar Banco de Dados

Execute o script de seed para criar e popular o banco de dados:

```bash
cd backend
npm run seed
```

Saída esperada:
```
✓ Cliente Localhost criado
✓ Cliente Devnology criado
✓ Cliente In8 criado
✓ Fornecedor Brazilian Provider criado
✓ Fornecedor European Provider criado
✓ Usuário admin criado (senha: admin123)
✓ Seed completado com sucesso!
```

#### 2. Configurar Variáveis de Ambiente (Opcional)

Crie um arquivo `.env` na pasta `backend`:

```env
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=24h
PORT=3000
```

### Frontend

#### 1. Configurar URL da API

Edite `lib/config/api_config.dart`:

```dart
class ApiConfig {
  static const String baseUrl = 'http://localhost:3000';
  // ...
}
```

#### 2. Configurar Domínios para Whitelabel (Opcional)

Para testar diferentes clientes, edite o arquivo `/etc/hosts`:

**Linux/Mac:**
```bash
sudo nano /etc/hosts
```

**Windows:**
```
C:\Windows\System32\drivers\etc\hosts
```

Adicione:
```
127.0.0.1 devnology.com
127.0.0.1 in8.com
```

## ▶️ Executando o Projeto

### Backend

```bash
cd backend
npm run start:dev
```

O servidor estará disponível em: `http://localhost:3000`

### Frontend

```bash
cd frontend
flutter run -d chrome
```

O aplicativo abrirá no navegador Chrome.

## 🔑 Credenciais de Teste

### Cliente: E-commerce Dev (localhost)
- **URL**: `http://localhost:8000`
- **Usuário**: `admin`
- **Senha**: `admin123`
- **Cor**: Azul

### Cliente: Devnology
- **URL**: `http://devnology.com:8000`
- **Usuário**: `devnology_user`
- **Senha**: `password123`
- **Cor**: Verde

### Cliente: In8
- **URL**: `http://in8.com:8000`
- **Usuário**: `in8_user`
- **Senha**: `password123`
- **Cor**: Roxo

## 📚 Documentação

### Documentos Disponíveis

- **[DER.md](./DER.md)** - Diagrama Entidade-Relacionamento do banco de dados
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Documentação completa da API
- **[ARQUITETURA_FRONTEND.md](./ARQUITETURA_FRONTEND.md)** - Arquitetura do frontend Flutter
- **[insomnia_collection.json](./insomnia_collection.json)** - Collection para Insomnia/Postman
- **[CORRECOES_REALIZADAS.md](./CORRECOES_REALIZADAS.md)** - Histórico de correções
- **[CRITERIOS_ACEITE.md](./CRITERIOS_ACEITE.md)** - Checklist dos critérios de aceite

### Endpoints Principais

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| POST | /auth/login | Fazer login | Não |
| POST | /auth/register | Registrar usuário | Não |
| GET | /clients/config | Obter config do cliente | Não |
| GET | /products | Listar produtos | Sim |
| GET | /products/:id | Obter produto | Sim |

## 📁 Estrutura do Projeto

```
ecommerce-whitelabel/
├── backend/
│   ├── src/
│   │   ├── auth/
│   │   ├── clients/
│   │   ├── products/
│   │   ├── providers/
│   │   ├── users/
│   │   ├── middleware/
│   │   └── seed.ts
│   ├── ecommerce.db
│   └── package.json
├── frontend/
│   ├── lib/
│   │   ├── config/
│   │   ├── models/
│   │   ├── providers/
│   │   ├── screens/
│   │   ├── services/
│   │   ├── widgets/
│   │   └── main.dart
│   └── pubspec.yaml
└── README.md
```

## ✨ Funcionalidades

### Backend

- ✅ Autenticação JWT com validação por domínio
- ✅ Whitelabel (múltiplos clientes)
- ✅ Agregação de produtos de múltiplos fornecedores
- ✅ Filtro e busca de produtos
- ✅ Paginação
- ✅ Middleware de detecção de cliente
- ✅ CORS configurado

### Frontend

- ✅ Login com validação
- ✅ Listagem de produtos em grid responsivo
- ✅ Filtro por categoria
- ✅ Busca de produtos
- ✅ Tema dinâmico (whitelabel)
- ✅ Splash screen
- ✅ Pull-to-refresh
- ✅ Tratamento de erros
- ✅ Loading states

## 🧪 Testes

### Testar Backend com cURL

#### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -H "Host: localhost:3000" \
  -d '{"username":"admin","password":"admin123"}'
```

#### Listar Produtos
```bash
curl -X GET http://localhost:3000/products \
  -H "Authorization: Bearer SEU_TOKEN" \
  -H "Host: localhost:3000"
```

### Testar Frontend

1. Execute o backend
2. Execute o frontend
3. Faça login com as credenciais de teste
4. Navegue pela listagem de produtos
5. Teste os filtros por categoria

## 🐛 Troubleshooting

### Erro 401 no Login

**Problema**: Domínio do cliente não corresponde

**Solução**: Certifique-se de que o header `Host` contém o domínio correto do cliente

### Banco de Dados não Criado

**Problema**: Arquivo `ecommerce.db` não existe

**Solução**: Execute o seed:
```bash
cd backend
npm run seed
```

### Erro de Permissão no Seed

**Problema**: `Permission denied` ao executar seed

**Solução**: Use pnpm:
```bash
pnpm run seed
```

### Frontend não Conecta ao Backend

**Problema**: Erro de conexão

**Solução**: 
1. Verifique se o backend está rodando na porta 3000
2. Verifique a URL em `api_config.dart`
3. Desabilite firewall temporariamente

### Produtos não Aparecem

**Problema**: Lista vazia após login

**Solução**:
1. Verifique se o token JWT está sendo enviado
2. Verifique se o cliente tem fornecedores associados
3. Verifique os logs do backend

## 📝 Scripts Disponíveis

### Backend

```bash
npm run start:dev    # Inicia servidor em modo desenvolvimento
npm run build        # Compila o projeto
npm run start:prod   # Inicia servidor em produção
npm run seed         # Popula banco de dados
npm run lint         # Executa linter
npm run test         # Executa testes
```

### Frontend

```bash
flutter run -d chrome        # Executa no Chrome
flutter run -d windows       # Executa no Windows
flutter build web            # Build para web
flutter test                 # Executa testes
flutter analyze              # Analisa código
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto foi desenvolvido para fins de processo seletivo.

## 👥 Autores

- Desenvolvido para o Processo Seletivo 2025

## 🙏 Agradecimentos

- APIs de fornecedores: MockAPI
- Imagens placeholder: PlaceIMG
- Comunidade Flutter e NestJS

---

**Nota**: Este é um projeto de demonstração para processo seletivo. Para uso em produção, considere implementar:
- Testes unitários e de integração
- CI/CD
- Monitoramento e logs
- Cache de produtos
- Rate limiting
- Validações mais robustas
- Migrations adequadas
- Ambiente de staging

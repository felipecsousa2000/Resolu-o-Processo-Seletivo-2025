# DER - Diagrama Entidade-Relacionamento

## Banco de Dados: E-commerce Whitelabel

### Diagrama

```mermaid
erDiagram
    CLIENTS ||--o{ USERS : "possui"
    CLIENTS ||--o{ CLIENT_PROVIDERS : "tem acesso"
    PROVIDERS ||--o{ CLIENT_PROVIDERS : "fornece para"
    
    CLIENTS {
        int id PK
        string domain UK "Domínio único do cliente"
        string name "Nome do cliente"
        string primary_color "Cor primária (#HEX)"
        string secondary_color "Cor secundária (#HEX)"
        string logo_url "URL do logotipo"
        boolean is_active "Cliente ativo"
    }
    
    USERS {
        int id PK
        int client_id FK
        string username UK "Nome de usuário único"
        string password_hash "Senha criptografada (bcrypt)"
        string role "Papel do usuário (admin/user)"
    }
    
    PROVIDERS {
        int id PK
        string name "Nome do fornecedor"
        string base_url "URL base da API"
        boolean is_active "Fornecedor ativo"
    }
    
    CLIENT_PROVIDERS {
        int client_id FK,PK
        int provider_id FK,PK
        boolean is_active "Associação ativa"
    }
```

## Descrição das Entidades

### CLIENTS (Clientes)

Representa os clientes do sistema whitelabel. Cada cliente tem seu próprio domínio e configurações visuais personalizadas.

**Campos:**
- **id**: Identificador único do cliente (Primary Key, Auto-increment)
- **domain**: Domínio único usado para identificar o cliente (Unique, Not Null)
  - Exemplos: `localhost`, `devnology.com`, `in8.com`
- **name**: Nome de exibição do cliente (Not Null)
- **primary_color**: Cor primária do tema em formato hexadecimal (Not Null)
- **secondary_color**: Cor secundária do tema em formato hexadecimal (Not Null)
- **logo_url**: URL da imagem do logotipo (Nullable)
- **is_active**: Indica se o cliente está ativo no sistema (Default: true)

**Relacionamentos:**
- Um cliente pode ter vários usuários (1:N com USERS)
- Um cliente pode ter acesso a vários fornecedores (N:M com PROVIDERS através de CLIENT_PROVIDERS)

### USERS (Usuários)

Representa os usuários que fazem login no sistema. Cada usuário pertence a um único cliente.

**Campos:**
- **id**: Identificador único do usuário (Primary Key, Auto-increment)
- **client_id**: Referência ao cliente ao qual o usuário pertence (Foreign Key, Not Null)
- **username**: Nome de usuário único no sistema (Unique, Not Null)
- **password_hash**: Senha criptografada usando bcrypt (Not Null)
- **role**: Papel do usuário no sistema (Not Null)
  - Valores possíveis: `admin`, `user`

**Relacionamentos:**
- Cada usuário pertence a um único cliente (N:1 com CLIENTS)

**Segurança:**
- As senhas são armazenadas usando bcrypt com salt factor 10
- O JWT token é gerado com base no id e username do usuário

### PROVIDERS (Fornecedores)

Representa os fornecedores externos que disponibilizam APIs de produtos.

**Campos:**
- **id**: Identificador único do fornecedor (Primary Key, Auto-increment)
- **name**: Nome do fornecedor (Not Null)
- **base_url**: URL base da API do fornecedor (Not Null)
  - Exemplo: `http://616d6bdb6dacbb001794ca17.mockapi.io/devnology/brazilian_provider`
- **is_active**: Indica se o fornecedor está ativo (Default: true)

**Relacionamentos:**
- Um fornecedor pode fornecer produtos para vários clientes (N:M com CLIENTS através de CLIENT_PROVIDERS)

### CLIENT_PROVIDERS (Associação Cliente-Fornecedor)

Tabela de relacionamento N:M entre clientes e fornecedores. Define quais fornecedores cada cliente tem acesso.

**Campos:**
- **client_id**: Referência ao cliente (Foreign Key, Primary Key composta)
- **provider_id**: Referência ao fornecedor (Foreign Key, Primary Key composta)
- **is_active**: Indica se a associação está ativa (Default: true)

**Chave Primária Composta:** (client_id, provider_id)

**Relacionamentos:**
- Conecta CLIENTS com PROVIDERS (N:M)

## Regras de Negócio

### Autenticação e Autorização

1. **Login por Domínio**: O sistema valida se o usuário pertence ao cliente cujo domínio está sendo acessado
2. **Token JWT**: Após login bem-sucedido, é gerado um token JWT válido por 24 horas
3. **Proteção de Rotas**: Endpoints de produtos requerem autenticação via JWT

### Whitelabel

1. **Identificação por Domínio**: O cliente é identificado pelo header 'Host' da requisição HTTP
2. **Configuração Visual**: Cada cliente tem suas próprias cores primária e secundária
3. **Isolamento de Dados**: Usuários só podem acessar dados do seu próprio cliente

### Produtos

1. **Agregação de Fornecedores**: Um cliente pode ter acesso a múltiplos fornecedores
2. **Busca Federada**: Ao listar produtos, o sistema busca de todos os fornecedores associados ao cliente
3. **Cache**: Não há cache implementado (produtos são buscados em tempo real)

## Dados de Exemplo

### Clientes Cadastrados

| ID | Domain | Nome | Cor Primária | Usuário | Senha |
|----|--------|------|--------------|---------|-------|
| 1 | localhost | E-commerce Dev | #2196F3 (Azul) | admin | admin123 |
| 2 | devnology.com | Devnology | #00AA00 (Verde) | devnology_user | password123 |
| 3 | in8.com | In8 | #800080 (Roxo) | in8_user | password123 |

### Fornecedores Cadastrados

| ID | Nome | Base URL |
|----|------|----------|
| 1 | Brazilian Provider | http://616d6bdb6dacbb001794ca17.mockapi.io/devnology/brazilian_provider |
| 2 | European Provider | http://616d6bdb6dacbb001794ca17.mockapi.io/devnology/european_provider |

### Associações Cliente-Fornecedor

| Cliente | Fornecedores |
|---------|--------------|
| E-commerce Dev (localhost) | Brazilian + European |
| Devnology | Brazilian |
| In8 | European |

## Tecnologias Utilizadas

- **ORM**: TypeORM
- **Banco de Dados**: SQLite (better-sqlite3)
- **Criptografia**: bcryptjs (salt factor 10)
- **Autenticação**: JWT (jsonwebtoken)
- **Validação**: Class-validator (NestJS)

## Migrations e Seeds

O projeto utiliza um script de seed (`src/seed.ts`) para popular o banco de dados inicial. Não há migrations separadas, pois o TypeORM está configurado com `synchronize: true` (apenas para desenvolvimento).

**⚠️ Importante**: Em produção, `synchronize` deve ser desabilitado e migrations adequadas devem ser criadas.

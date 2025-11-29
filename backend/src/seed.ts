import { DataSource } from 'typeorm';
import { Client } from './clients/client.entity';
import { Provider } from './providers/provider.entity';
import { ClientProvider } from './client-providers/client-provider.entity';
import { User } from './users/user.entity';
import * as bcrypt from 'bcryptjs';

const AppDataSource = new DataSource({
  type: 'better-sqlite3',
  database: 'ecommerce.db',
  entities: [Client, Provider, ClientProvider, User],
  synchronize: true,
});

async function seed() {
  await AppDataSource.initialize();

  const clientRepository = AppDataSource.getRepository(Client);
  const providerRepository = AppDataSource.getRepository(Provider);
  const clientProviderRepository = AppDataSource.getRepository(ClientProvider);
  const userRepository = AppDataSource.getRepository(User);

  console.log('Criando clientes...');
  
  // Criar Cliente para Desenvolvimento (Localhost)
  const localhostClient = await clientRepository.save({
    domain: 'localhost',
    name: 'E-commerce Dev',
    primary_color: '#2196F3', // Azul
    secondary_color: '#FFFFFF',
    logo_url: 'https://via.placeholder.com/200?text=Dev',
    is_active: true,
  } );

  console.log('✓ Cliente Localhost criado');

  // Criar Cliente 1: Devnology (Verde)
  const devnologyClient = await clientRepository.save({
    domain: 'devnology.com',
    name: 'Devnology',
    primary_color: '#00AA00', // Verde
    secondary_color: '#FFFFFF',
    logo_url: 'https://via.placeholder.com/200?text=Devnology',
    is_active: true,
  } );

  console.log('✓ Cliente Devnology criado');

  // Criar Cliente 2: In8 (Roxo)
  const in8Client = await clientRepository.save({
    domain: 'in8.com',
    name: 'In8',
    primary_color: '#800080', // Roxo
    secondary_color: '#FFFFFF',
    logo_url: 'https://via.placeholder.com/200?text=In8',
    is_active: true,
  } );

  console.log('✓ Cliente In8 criado');

  console.log('Criando fornecedores...');

  // Criar Fornecedor 1: Brazilian Provider
  const brazilianProvider = await providerRepository.save({
    name: 'Brazilian Provider',
    base_url: 'http://616d6bdb6dacbb001794ca17.mockapi.io/devnology/brazilian_provider',
    is_active: true,
  } );

  console.log('✓ Fornecedor Brazilian Provider criado');

  // Criar Fornecedor 2: European Provider
  const europeanProvider = await providerRepository.save({
    name: 'European Provider',
    base_url: 'http://616d6bdb6dacbb001794ca17.mockapi.io/devnology/european_provider',
    is_active: true,
  } );

  console.log('✓ Fornecedor European Provider criado');

  console.log('Associando fornecedores aos clientes...');

  // Associar Localhost com ambos os fornecedores
  await clientProviderRepository.save({
    client_id: localhostClient.id,
    provider_id: brazilianProvider.id,
    is_active: true,
  });

  await clientProviderRepository.save({
    client_id: localhostClient.id,
    provider_id: europeanProvider.id,
    is_active: true,
  });

  console.log('✓ Localhost associado aos fornecedores');

  // Associar Devnology com Brazilian Provider
  await clientProviderRepository.save({
    client_id: devnologyClient.id,
    provider_id: brazilianProvider.id,
    is_active: true,
  });

  console.log('✓ Devnology associada ao Brazilian Provider');

  // Associar In8 com European Provider
  await clientProviderRepository.save({
    client_id: in8Client.id,
    provider_id: europeanProvider.id,
    is_active: true,
  });

  console.log('✓ In8 associada ao European Provider');

  console.log('Criando usuários...');

  // Criar Usuário para Localhost
  const localhostUser = await userRepository.save({
    client_id: localhostClient.id,
    username: 'admin',
    password_hash: await bcrypt.hash('admin123', 10),
    role: 'admin',
  });

  console.log('✓ Usuário admin criado (senha: admin123)');

  // Criar Usuário 1: Devnology
  const devnologyUser = await userRepository.save({
    client_id: devnologyClient.id,
    username: 'devnology_user',
    password_hash: await bcrypt.hash('password123', 10),
    role: 'user',
  });

  console.log('✓ Usuário devnology_user criado (senha: password123)');

  // Criar Usuário 2: In8
  const in8User = await userRepository.save({
    client_id: in8Client.id,
    username: 'in8_user',
    password_hash: await bcrypt.hash('password123', 10),
    role: 'user',
  });

  console.log('✓ Usuário in8_user criado (senha: password123)');

  console.log('\n========================================');
  console.log('✓ Seed completado com sucesso!');
  console.log('========================================\n');

  console.log('Dados de Teste:');
  console.log('\nCliente Localhost (Desenvolvimento):');
  console.log('  Domínio: localhost');
  console.log('  Cor Primária: #2196F3 (Azul)');
  console.log('  Usuário: admin');
  console.log('  Senha: admin123');
  console.log('  Fornecedores: Brazilian + European Provider');
  console.log('\nCliente 1 - Devnology:');
  console.log('  Domínio: devnology.com');
  console.log('  Cor Primária: #00AA00 (Verde)');
  console.log('  Usuário: devnology_user');
  console.log('  Senha: password123');
  console.log('  Fornecedor: Brazilian Provider');

  console.log('\nCliente 2 - In8:');
  console.log('  Domínio: in8.com');
  console.log('  Cor Primária: #800080 (Roxo)');
  console.log('  Usuário: in8_user');
  console.log('  Senha: password123');
  console.log('  Fornecedor: European Provider');

  await AppDataSource.destroy();
}

seed().catch(console.error);

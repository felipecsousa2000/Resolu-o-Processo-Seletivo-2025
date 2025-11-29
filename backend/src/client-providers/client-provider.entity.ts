import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Client } from '../clients/client.entity';
import { Provider } from '../providers/provider.entity';

@Entity('client_providers')
export class ClientProvider {
  @PrimaryColumn()
  client_id: number;

  @PrimaryColumn()
  provider_id: number;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @ManyToOne(() => Client, (client) => client.clientProviders, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @ManyToOne(() => Provider, (provider) => provider.clientProviders, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'provider_id' })
  provider: Provider;
}

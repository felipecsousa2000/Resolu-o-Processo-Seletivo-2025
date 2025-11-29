import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { ClientProvider } from '../client-providers/client-provider.entity';

@Entity('providers')
export class Provider {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 500 })
  base_url: string;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @OneToMany(() => ClientProvider, (cp) => cp.provider)
  clientProviders: ClientProvider[];
}

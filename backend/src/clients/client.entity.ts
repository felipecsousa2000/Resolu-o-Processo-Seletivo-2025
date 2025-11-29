import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { ClientProvider } from '../client-providers/client-provider.entity';

@Entity('clients')
export class Client {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, unique: true })
  domain: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 7, default: '#000000' })
  primary_color: string;

  @Column({ type: 'varchar', length: 7, default: '#FFFFFF' })
  secondary_color: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  logo_url: string;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @OneToMany(() => User, (user) => user.client)
  users: User[];

  @OneToMany(() => ClientProvider, (cp) => cp.client)
  clientProviders: ClientProvider[];
}

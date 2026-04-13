import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';
import { Locacao } from '../../locacoes/entities/locacao.entity';

@Entity('clientes')
export class Cliente {
  @PrimaryColumn({ name: 'cliente', type: 'decimal', precision: 18, scale: 0 })
  cliente: string;

  @Column({ name: 'nome', type: 'char', length: 30 })
  nome: string;

  @Column({ name: 'endereco', type: 'char', length: 40, nullable: true })
  endereco?: string;

  @Column({ name: 'fone', type: 'char', length: 15 })
  fone: string;

  @OneToMany(() => Locacao, (locacao) => locacao.cliente)
  locacoes: Locacao[];
}

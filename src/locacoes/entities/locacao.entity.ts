import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { Filme } from '../../filmes/entities/filme.entity';
import { Cliente } from '../../clientes/entities/cliente.entity';

@Entity('locacoes')
export class Locacao {
  @PrimaryColumn({ name: 'locacao', type: 'double' })
  locacao: number;

  @ManyToOne(() => Filme, (filme) => filme.locacoes, {
    nullable: false,
    eager: true,
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'filme', referencedColumnName: 'filme' })
  filme: Filme;

  @ManyToOne(() => Cliente, (cliente) => cliente.locacoes, {
    nullable: false,
    eager: true,
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'cliente', referencedColumnName: 'cliente' })
  cliente: Cliente;

  @Column({ name: 'emissao', type: 'timestamp' })
  emissao: Date;

  @Column({ name: 'devolucao', type: 'timestamp', nullable: true })
  devolucao?: Date;

  @Column({ name: 'valor', type: 'decimal', precision: 10, scale: 2 })
  valor: string;
}

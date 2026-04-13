import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Estilo } from '../../estilos/entities/estilo.entity';
import { Locacao } from '../../locacoes/entities/locacao.entity';

@Entity('filmes')
export class Filme {
  @PrimaryGeneratedColumn({ name: 'filme', type: 'int' })
  filme: number;

  @ManyToOne(() => Estilo, (estilo) => estilo.filmes, {
    nullable: false,
    eager: true,
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'estilo', referencedColumnName: 'estilo' })
  estilo: Estilo;

  @Column({ name: 'nome', type: 'char', length: 30 })
  nome: string;

  @Column({ name: 'ano', type: 'char', length: 4 })
  ano: string;

  @Column({ name: 'duracao', type: 'char', length: 3 })
  duracao: string;

  @Column({ name: 'foto', type: 'char', length: 45 })
  foto: string;

  @Column({ name: 'sinopse', type: 'longtext', nullable: true })
  sinopse?: string;

  @Column({ name: 'video', type: 'char', length: 45, nullable: true })
  video?: string;

  @OneToMany(() => Locacao, (locacao) => locacao.filme)
  locacoes: Locacao[];
}

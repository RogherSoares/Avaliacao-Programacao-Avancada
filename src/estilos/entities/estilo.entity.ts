import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';
import { Filme } from '../../filmes/entities/filme.entity';

@Entity('estilos')
export class Estilo {
  @PrimaryColumn({ name: 'estilo', type: 'tinyint', unsigned: true })
  estilo: number;

  @Column({ name: 'nome', type: 'char', length: 15 })
  nome: string;

  @OneToMany(() => Filme, (filme) => filme.estilo)
  filmes: Filme[];
}

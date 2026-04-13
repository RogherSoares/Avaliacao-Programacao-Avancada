import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  Min,
  Max,
} from 'class-validator';

export class CreateFilmeDto {
  @IsInt()
  @Min(0)
  @Max(255)
  estilo: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  nome: string;

  @IsString()
  @Length(4, 4)
  ano: string;

  @IsString()
  @Length(3, 3)
  duracao: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(45)
  foto: string;

  @IsString()
  @IsOptional()
  sinopse?: string;

  @IsString()
  @IsOptional()
  @MaxLength(45)
  video?: string;
}

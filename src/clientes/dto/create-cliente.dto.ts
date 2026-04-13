import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateClienteDto {
  @IsString()
  @Matches(/^\d{1,18}$/)
  cliente: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  nome: string;

  @IsString()
  @IsOptional()
  @MaxLength(40)
  endereco?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(15)
  fone: string;
}

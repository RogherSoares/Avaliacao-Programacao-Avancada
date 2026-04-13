import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  Max,
  Min,
} from 'class-validator';

export class CreateLocacaoDto {
  @IsNumber({ allowNaN: false, allowInfinity: false })
  locacao: number;

  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(1)
  filme: number;

  @IsString()
  @Matches(/^\d{1,18}$/)
  cliente: string;

  @IsDateString()
  @IsNotEmpty()
  emissao: string;

  @IsDateString()
  @IsOptional()
  devolucao?: string;

  @IsNumber({ allowNaN: false, allowInfinity: false, maxDecimalPlaces: 2 })
  @Min(0)
  @Max(99999999.99)
  valor: number;
}

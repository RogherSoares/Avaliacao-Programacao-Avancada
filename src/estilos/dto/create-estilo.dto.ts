import {
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
  Max,
  Min,
} from 'class-validator';

export class CreateEstiloDto {
  @IsInt()
  @Min(0)
  @Max(255)
  estilo: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(15)
  nome: string;
}

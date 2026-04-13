import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseFloatPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { LocacoesService } from './locacoes.service';
import { CreateLocacaoDto } from './dto/create-locacao.dto';
import { UpdateLocacaoDto } from './dto/update-locacao.dto';

@Controller('locacoes')
export class LocacoesController {
  constructor(private readonly locacoesService: LocacoesService) {}

  @Post()
  create(@Body() createLocacaoDto: CreateLocacaoDto) {
    return this.locacoesService.create(createLocacaoDto);
  }

  @Get()
  findAll() {
    return this.locacoesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseFloatPipe) id: number) {
    return this.locacoesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseFloatPipe) id: number,
    @Body() updateLocacaoDto: UpdateLocacaoDto,
  ) {
    return this.locacoesService.update(id, updateLocacaoDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseFloatPipe) id: number) {
    return this.locacoesService.remove(id);
  }
}

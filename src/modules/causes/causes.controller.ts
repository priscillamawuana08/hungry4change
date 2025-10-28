import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CausesService } from './causes.service';
import { CreateCauseDto } from './dto/create-cause.dto';
import { UpdateCauseDto } from './dto/update-cause.dto';
import { Public } from '../auth/public.decorator';

@Controller('causes')
export class CausesController {
  constructor(private service: CausesService) {}
  @Public() @Get() findAll() { return this.service.findAll(); }
  @Public() @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); }
  @Post() create(@Body() dto: CreateCauseDto) { return this.service.create(dto); }
  @Put(':id') update(@Param('id') id: string, @Body() dto: UpdateCauseDto) { return this.service.update(id, dto); }
  @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}

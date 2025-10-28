import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { VolunteersService } from './volunteers.service';
import { CreateVolunteerDto } from './dto/create-volunteer.dto';
import { Public } from '../auth/public.decorator';
import { UpdateVolunteerDto } from './dto/update-volunteer.dto';

@Controller('volunteers')
export class VolunteersController {
  constructor(private service: VolunteersService) {}
  @Public() @Get() findAll() { return this.service.findAll(); }
  @Post() create(@Body() dto: CreateVolunteerDto) { return this.service.create(dto); }
  @Put(':id') update(@Param('id') id: string, @Body() dto: UpdateVolunteerDto) { return this.service.update(id, dto); }
  @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}

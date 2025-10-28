import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { DonationsService } from './donations.service';
import { CreateDonationDto } from './dto/create-donation.dto';
import { Public } from '../auth/public.decorator';

@Controller('donations')
export class DonationsController {
  constructor(private service: DonationsService) {}
  @Public() @Post() create(@Body() dto: CreateDonationDto) { return this.service.create(dto); }
  @Get('cause/:id') byCause(@Param('id') id: string) { return this.service.findByCause(id); }
  @Public() @Get('stats') stats() { return this.service.stats(); }
}

import { Body, Controller, Get, Put } from '@nestjs/common';
import { ContactService } from './contact.service';
import { UpdateContactDto } from './dto/update-contact.dto';
import { Public } from '../auth/public.decorator';

@Controller('contact')
export class ContactController {
  constructor(private service: ContactService) {}
  @Public() @Get() get() { return this.service.get(); }
  @Put() update(@Body() dto: UpdateContactDto) { return this.service.update(dto); }
}

import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { BlogsService } from './blogs.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { Public } from '../auth/public.decorator';

@Controller('blogs')
export class BlogsController {
  constructor(private service: BlogsService) {}
  @Public() @Get() list() { return this.service.list(); }
  @Public() @Get(':slug') bySlug(@Param('slug') slug: string) { return this.service.bySlug(slug); }
  @Post() create(@Body() dto: CreateBlogDto) { return this.service.create(dto); }
  @Put(':id') update(@Param('id') id: string, @Body() dto: UpdateBlogDto) { return this.service.update(id, dto); }
  @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}

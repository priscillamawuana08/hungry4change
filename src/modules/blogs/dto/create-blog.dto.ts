import { IsOptional, IsString } from 'class-validator';

export class CreateBlogDto {
  @IsString()
  title: string;

  @IsString()
  slug: string;

  @IsOptional() @IsString()
  excerpt?: string;

  @IsString()
  content: string;

  @IsOptional() @IsString()
  imageUrl?: string;
}

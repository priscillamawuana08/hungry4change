import { IsOptional, IsString } from 'class-validator';

export class CreateTestimonialDto {
  @IsString()
  name: string;

  @IsOptional() @IsString()
  role?: string;

  @IsString()
  message: string;

  @IsOptional() @IsString()
  imageUrl?: string;
}

import { IsObject, IsOptional, IsString } from 'class-validator';

export class CreateVolunteerDto {
  @IsString()
  name: string;

  @IsOptional() @IsString()
  role?: string;

  @IsOptional() @IsString()
  bio?: string;

  @IsOptional() @IsString()
  imageUrl?: string;

  @IsOptional() @IsObject()
  socialLinks?: Record<string, string>;
}

import { IsObject, IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdateContactDto {
  @IsOptional() @IsString()
  email?: string;

  @IsOptional() @IsString()
  phone?: string;

  @IsOptional() @IsString()
  address?: string;

  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try { return JSON.parse(value); } catch { return value; }
    }
    return value;
  })
  @IsObject()
  socialLinks?: Record<string, string>;
}

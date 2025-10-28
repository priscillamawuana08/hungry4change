import { IsIn, IsNotEmpty, IsNumberString, IsOptional, IsString } from 'class-validator';

export class CreateCauseDto {
  @IsString() @IsNotEmpty()
  title: string;

  @IsString() @IsNotEmpty()
  category: string;

  @IsString() @IsNotEmpty()
  description: string;

  // DB is DECIMAL, accept "123.45" as string
  @IsNumberString()
  goalAmount: string;

  @IsOptional() @IsString()
  imageUrl?: string;

  @IsOptional() @IsIn(['active','completed','archived'])
  status?: 'active'|'completed'|'archived';
}

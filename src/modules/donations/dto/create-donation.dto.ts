import { IsEmail, IsNotEmpty, IsNumberString, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateDonationDto {
  @IsUUID() @IsNotEmpty()
  causeId: string;

  @IsOptional() @IsString()
  donorName?: string;

  @IsOptional() @IsEmail()
  donorEmail?: string;

  @IsNumberString()
  amount: string;
}

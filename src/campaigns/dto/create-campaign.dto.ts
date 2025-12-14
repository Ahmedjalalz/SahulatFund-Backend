import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsArray,
  IsOptional,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateCampaignDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  description: string;

  @IsString()
  @IsNotEmpty()
  story: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000000) // allow large base64 images
  imageUrl: string;

  @IsNumber()
  @IsPositive()
  @Type(() => Number)
  goal: number;

  @IsNumber()
  @IsPositive()
  @Type(() => Number)
  daysLeft: number;

  @IsString()
  @IsNotEmpty()
  category: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  documents?: string[];
}

import { IsString, Length } from 'class-validator';

export class CreateUnitDto {
  @IsString()
  @Length(1, 100)
  name: string;

  @IsString()
  @Length(1, 10)
  abbreviation: string;
}

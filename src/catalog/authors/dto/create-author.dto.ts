import { IsDate, IsOptional, IsUrl, Length } from 'class-validator';

export class CreateAuthorDto {
  @Length(2, 30)
  name: string;

  @Length(2, 30)
  country: string;

  @IsOptional()
  @Length(2, 500)
  description: string | undefined | null;

  @IsUrl({ protocols: ['https'] })
  photo: string;

  @IsDate()
  dateOfBirth: Date;
}

import { IsDate, IsOptional, IsUrl, Length } from 'class-validator';

export class UpdateAlbumDto {
  @Length(2, 100)
  title: string;

  @IsOptional()
  @Length(2, 1000)
  description: string | undefined | null;

  @IsUrl({ protocols: ['https'] })
  cover: string;

  @IsDate()
  date: Date;
}

export class ReadAuthorDto {
  id: string;

  name: string;

  country: string;

  description: string | undefined | null;

  photo: string;

  dateOfBirth: Date;

  albumsTotal: number;
}

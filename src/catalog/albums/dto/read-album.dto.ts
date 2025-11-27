export class ReadAlbumAuthorDto {
  id: string;

  name: string;
}

export class ReadAlbumDto {
  id: string;

  title: string;

  description: string | null;

  cover: string;

  date: Date;

  author: ReadAlbumAuthorDto;
}

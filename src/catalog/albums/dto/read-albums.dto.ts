import { ReadAlbumDto } from './read-album.dto';

export class ReadAlbumsDto {
  totalPages: number;
  data: ReadAlbumDto[];
}

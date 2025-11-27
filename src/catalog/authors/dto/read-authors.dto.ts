import { ReadAuthorDto } from './read-author.dto';

export class ReadAuthorsDto {
  totalPages: number;
  data: ReadAuthorDto[];
}

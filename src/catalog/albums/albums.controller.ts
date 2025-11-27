import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  CreateAlbumDto,
  ReadAlbumDto,
  ReadAlbumsDto,
  GetAlbumParams,
  ReadAlbumsQueryDto,
  UpdateAlbumDto,
} from './dto';
import { AlbumsService } from './albums.service';
@Controller('albums')
export class AlbumsController {
  constructor(private readonly albumsService: AlbumsService) {}

  @Get()
  getAll(@Query() query: ReadAlbumsQueryDto): Promise<ReadAlbumsDto> {
    return this.albumsService.getAll(query);
  }

  @Get(':albumId')
  getOne(@Param() { albumId }: GetAlbumParams): Promise<ReadAlbumDto> {
    return this.albumsService.getOne(albumId);
  }

  @Post()
  create(@Body() album: CreateAlbumDto): Promise<ReadAlbumDto> {
    return this.albumsService.create(album);
  }

  @Patch(':albumId')
  update(
    @Param() { albumId }: GetAlbumParams,
    @Body() album: UpdateAlbumDto,
  ): Promise<ReadAlbumDto> {
    return this.albumsService.update(albumId, album);
  }

  @Delete(':albumId')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param() { albumId }: GetAlbumParams): Promise<void> {
    return this.albumsService.delete(albumId);
  }
}

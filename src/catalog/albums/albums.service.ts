import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  CreateAlbumDto,
  ReadAlbumDto,
  ReadAlbumsDto,
  ReadAlbumsQueryDto,
  UpdateAlbumDto,
} from './dto';
import { DatabaseService } from 'src/database/database.service';
import { Prisma } from 'generated/prisma';
import { randomUUID } from 'crypto';

@Injectable()
export class AlbumsService {
  constructor(private readonly databaseService: DatabaseService) {}
  private async existingAlbum(title: string, albumId?: string): Promise<void> {
    const id = albumId ? { not: albumId } : undefined;
    const album = await this.databaseService.album.findFirst({
      where: {
        title: {
          equals: title,
          mode: 'insensitive',
        },
        id,
      },
    });

    if (album) {
      throw new ConflictException(`Album ${title} already exists`);
    }
  }

  async getAll(query: ReadAlbumsQueryDto): Promise<ReadAlbumsDto> {
    const title: Prisma.StringFilter | undefined = query.search
      ? { contains: query.search, mode: 'insensitive' }
      : undefined;
    const count = await this.databaseService.album.count({ where: { title } });

    const albums = await this.databaseService.album.findMany({
      skip: query.skip,
      take: query.take,
      where: { title },
      omit: {
        authorId: true,
      },
      orderBy: { title: 'asc' },
      include: { author: { select: { name: true, id: true } } },
    });

    return {
      totalPages: Math.ceil(count / query.take),
      data: albums,
    };
  }

  async getOne(albumId: string): Promise<ReadAlbumDto> {
    const album = await this.databaseService.album.findUnique({
      where: { id: albumId },
      include: { author: { select: { name: true, id: true } } },
      omit: { authorId: true },
    });

    if (!album) {
      throw new NotFoundException('Album not found');
    }

    return album;
  }

  async create(data: CreateAlbumDto): Promise<ReadAlbumDto> {
    await this.existingAlbum(data.title);

    const album = await this.databaseService.album.create({
      data: {
        ...data,
        id: randomUUID(),
      },
      include: { author: { select: { name: true, id: true } } },
      omit: { authorId: true },
    });

    return album;
  }

  async update(albumId: string, data: UpdateAlbumDto): Promise<ReadAlbumDto> {
    await this.existingAlbum(data.title, albumId);
    const album = await this.databaseService.album.update({
      where: { id: albumId },
      data,
      include: { author: { select: { name: true, id: true } } },
    });

    return album;
  }

  async delete(albumId: string): Promise<void> {
    await this.databaseService.album.delete({ where: { id: albumId } });
  }
}

import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  CreateAuthorDto,
  ReadAuthorDto,
  ReadAuthorsDto,
  ReadAuthorsQueryDto,
} from './dto';
import { DatabaseService } from 'src/database/database.service';
import { Prisma } from 'generated/prisma';
import { randomUUID } from 'crypto';

@Injectable()
export class AuthorsService {
  constructor(private readonly databaseService: DatabaseService) {}
  private async existingUser(name: string, authorId?: string): Promise<void> {
    const id = authorId ? { not: authorId } : undefined;
    const user = await this.databaseService.author.findFirst({
      where: {
        name: {
          equals: name,
          mode: 'insensitive',
        },
        id,
      },
    });

    if (user) {
      throw new ConflictException(`Author ${name} already exists`);
    }
  }

  async getAll(query: ReadAuthorsQueryDto): Promise<ReadAuthorsDto> {
    const name: Prisma.StringFilter | undefined = query.search
      ? { contains: query.search, mode: 'insensitive' }
      : undefined;
    const count = await this.databaseService.author.count({ where: { name } });

    const authors = await this.databaseService.author.findMany({
      skip: query.skip,
      take: query.take,
      where: { name },
      orderBy: { name: 'asc' },
      include: { albums: { select: { id: true } } },
    });

    return {
      totalPages: Math.ceil(count / query.take),
      data: authors.map((author) => ({
        albumsTotal: +author.albums.length,
        ...author,
      })),
    };
  }

  async getOne(authorId: string): Promise<ReadAuthorDto> {
    const author = await this.databaseService.author.findUnique({
      where: { id: authorId },
      include: { albums: { select: { id: true } } },
    });

    if (!author) {
      throw new NotFoundException('Author not found');
    }

    return { ...author, albumsTotal: +author.albums.length };
  }

  async create(data: CreateAuthorDto): Promise<ReadAuthorDto> {
    await this.existingUser(data.name);
    const author = await this.databaseService.author.create({
      data: {
        ...data,
        id: randomUUID(),
      },
      include: { albums: { select: { id: true } } },
    });

    return { ...author, albumsTotal: +author.albums.length };
  }

  async update(
    authorId: string,
    data: CreateAuthorDto,
  ): Promise<ReadAuthorDto> {
    await this.existingUser(data.name, authorId);
    const author = await this.databaseService.author.update({
      where: { id: authorId },
      data,
      include: { albums: { select: { id: true } } },
    });

    return { ...author, albumsTotal: +author.albums.length };
  }

  async delete(authorId: string): Promise<void> {
    await this.databaseService.author.delete({ where: { id: authorId } });
  }
}

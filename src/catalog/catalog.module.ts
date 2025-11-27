import { Module } from '@nestjs/common';
import { AuthorsController } from './authors/authors.controller';
import { AuthorsService } from './authors/authors.service';
import { DatabaseModule } from 'src/database/database.module';
import { AlbumsController } from './albums/albums.controller';
import { AlbumsService } from './albums/albums.service';

@Module({
  imports: [DatabaseModule],
  controllers: [AuthorsController, AlbumsController],
  providers: [AuthorsService, AlbumsService],
})
export class CatalogModule {}

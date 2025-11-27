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
import { AuthorsService } from './authors.service';
import {
  CreateAuthorDto,
  ReadAuthorDto,
  ReadAuthorsDto,
  GetAuthorParams,
  ReadAuthorsQueryDto,
} from './dto';
@Controller('authors')
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) {}

  @Get()
  getAll(@Query() query: ReadAuthorsQueryDto): Promise<ReadAuthorsDto> {
    return this.authorsService.getAll(query);
  }

  @Get(':authorId')
  getOne(@Param() { authorId }: GetAuthorParams): Promise<ReadAuthorDto> {
    return this.authorsService.getOne(authorId);
  }

  @Post()
  create(@Body() author: CreateAuthorDto): Promise<ReadAuthorDto> {
    return this.authorsService.create(author);
  }

  @Patch(':authorId')
  update(
    @Param() { authorId }: GetAuthorParams,
    @Body() author: CreateAuthorDto,
  ): Promise<ReadAuthorDto> {
    return this.authorsService.update(authorId, author);
  }

  @Delete(':authorId')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param() { authorId }: GetAuthorParams): Promise<void> {
    return this.authorsService.delete(authorId);
  }
}

import { Body, Controller, Post } from '@nestjs/common';
import { CreateBookDto } from './dtos/create-book.dto.js';
import { BooksService } from './books.service.js';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  create(@Body() book: CreateBookDto): CreateBookDto {
    return this.booksService.create(book);
  }
}

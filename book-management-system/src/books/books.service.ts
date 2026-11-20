import { Injectable } from '@nestjs/common';
import { CreateBookDto } from './dtos/create-book.dto.js';

@Injectable()
export class BooksService {
  create(book: CreateBookDto): CreateBookDto {
    return book;
  }
}

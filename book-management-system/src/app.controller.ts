import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('books')
  @HttpCode(HttpStatus.OK)
  receiveBook(@Body() book: Record<string, unknown>) {
    return { message: 'Book received', book };
  }
}

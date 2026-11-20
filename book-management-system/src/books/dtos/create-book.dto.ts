import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateBookDto {
  @IsNumber({}, { message: 'id must be a number' })
  id: number;

  @IsString({ message: 'name must be a string' })
  @IsNotEmpty({ message: 'name should not be empty' })
  name: string;

  @IsString({ message: 'author name must be a string' })
  @IsNotEmpty({ message: 'author name should not be empty' })
  author_name: string;

  @IsInt({ message: 'page number must be a number ' })
  @IsPositive({ message: 'page number must be a positive number' })
  pages: number;
}

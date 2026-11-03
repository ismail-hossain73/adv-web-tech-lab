import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('faculties')
export class Faculty {
  @PrimaryColumn('text')
  Id: string;

  @Column('text')
  Name: string;

  @Column('text')
  expertise: string;

  @Column('integer')
  noOfPublication: number;
}

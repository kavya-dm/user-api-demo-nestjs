import { Inject, Injectable } from '@nestjs/common';
import type { DatabaseConnection } from '../database/database.types';

@Injectable()
export class UsersService {
  constructor(
    @Inject('DatabaseConnection')
    private readonly database: DatabaseConnection,
  ) {}

  findAllUsers() {
    return this.database.findAll();
  }
}

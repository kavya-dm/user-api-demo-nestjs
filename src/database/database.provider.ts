import { DatabaseConnection } from './database.types';

/**
 * In-memory database implementation for development use.
 */
export class InMemoryDatabase implements DatabaseConnection {
  private data = [{ id: 1, name: 'Alice' }];

  findAll() {
    return this.data;
  }
}

/**
 * JSON-style database implementation simulating production storage.
 */
export class JsonDatabase implements DatabaseConnection {
  private data = [{ id: 1, name: 'Bob (from JSON)' }];

  findAll() {
    return this.data;
  }
}

import { DynamicModule, Module } from '@nestjs/common';
import { InMemoryDatabase, JsonDatabase } from './database.provider';
import { DatabaseConnection } from './database.types';

/**
 * Dynamic module enabling configurable database setup.
 */
@Module({})
export class DatabaseModule {
  /**
   * Synchronous configuration for static setups.
   */
  static forRoot(type: 'memory' | 'json'): DynamicModule {
    const databaseProvider = {
      provide: 'DatabaseConnection',
      useClass: type === 'json' ? JsonDatabase : InMemoryDatabase,
    };

    return {
      module: DatabaseModule,
      providers: [databaseProvider],
      exports: [databaseProvider],
    };
  }

  /**
   * Asynchronous configuration for runtime or external config loading.
   */
  static forRootAsync(): DynamicModule {
    const databaseProvider = {
      provide: 'DatabaseConnection',
      inject: ['ConfigService'],
      useFactory: async (config: any): Promise<DatabaseConnection> => {
        // Async provider allows delayed initialization
        await new Promise((res) => setTimeout(res, 100));

        return config.databaseType === 'json'
          ? new JsonDatabase()
          : new InMemoryDatabase();
      },
    };

    return {
      module: DatabaseModule,
      providers: [databaseProvider],
      exports: [databaseProvider],
    };
  }
}

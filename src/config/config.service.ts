import { Provider } from '@nestjs/common';
import { AppConfig } from './config.types';

/**
 * Custom provider using useFactory to return environment-specific configuration.
 */
export const ConfigServiceProvider: Provider = {
  provide: 'ConfigService',
  useFactory: (): AppConfig => {
    const env = process.env.NODE_ENV || 'development';

    if (env === 'production') {
      return { databaseType: 'json' };
    }

    return { databaseType: 'memory' };
  },
};

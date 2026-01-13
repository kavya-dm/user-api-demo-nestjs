import { Module, Global } from '@nestjs/common';
import { ConfigServiceProvider } from './config.service';

/**
 * Global module makes ConfigService available application-wide.
 */
@Global()
@Module({
  providers: [ConfigServiceProvider],
  exports: [ConfigServiceProvider],
})
export class ConfigModule {}

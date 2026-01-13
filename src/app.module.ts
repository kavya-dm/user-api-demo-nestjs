import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { UsersController } from './users/users.controller';
import { UsersService } from './users/users.service';
import { ConfigModule } from './config/config.module';

@Module({
  imports: [
    ConfigModule,                 // ConfigService is now global
    DatabaseModule.forRootAsync(), // Can inject ConfigService
  ],
  controllers: [UsersController],
  providers: [UsersService],
})
export class AppModule {}

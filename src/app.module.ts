import { Module, Logger } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnimalsModule } from './animals/animals.module';
import { LocationsModule } from './locations/locations.module';
import { UsersModule } from './users/users.module';

const logger = new Logger('AppModule');

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => {
        const config = {
          type: 'postgres' as const,
          host: cfg.getOrThrow('DB_HOST'),
          port: cfg.getOrThrow<number>('DB_PORT'),
          username: cfg.getOrThrow('DB_USER'),
          password: cfg.getOrThrow('DB_PASSWORD'),
          database: cfg.getOrThrow('DB_NAME'),
          autoLoadEntities: true,
          synchronize: true,
          ssl: false,
        };
        logger.log(`Conectando a: ${config.host}:${config.port}`);
        return config;
      },
    }),

    AnimalsModule,
    LocationsModule,
    UsersModule,
  ],
})
export class AppModule {}

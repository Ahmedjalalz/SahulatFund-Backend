// src/app.module.ts   ← REPLACE YOUR ENTIRE FILE WITH THIS

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CampaignsModule } from './campaigns/campaigns.module';  // ← correct path

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '12345',           // ← your password
      database: 'postgres',
      autoLoadEntities: true,
      synchronize: true,
    }),
    CampaignsModule,              // ← this loads your real controller
  ],
})
export class AppModule {}
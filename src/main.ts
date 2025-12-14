// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // THIS IS THE ONLY LINE THAT MATTERS RIGHT NOW
  app.enableCors(); // ← allows EVERYTHING (perfect for dev)

  await app.listen(3001);
  console.log('Backend is LIVE on http://localhost:3001');
}
bootstrap();
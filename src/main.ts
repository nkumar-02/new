import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as express from 'express';
import * as path from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  const expressApp = app.getHttpAdapter().getInstance();

  // Set view engine
  expressApp.set('view engine', 'hbs');
  expressApp.set('views', path.join(__dirname, '../views'));

  // Serve static files
  expressApp.use(express.static(path.join(__dirname, '../public')));

  // Add error handling middleware
  expressApp.use((err, req, res, next) => {
    console.error('❌ Error:', err);
    res.status(err.statusCode || 500).json({
      statusCode: err.statusCode || 500,
      message: err.message || 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? err : undefined,
    });
  });

  const port = process.env.PORT || 3000;
  await app.listen(port, () => {
    console.log(`🏥 Iswarya Hospital API running on http://localhost:${port}`);
  });
}

bootstrap();

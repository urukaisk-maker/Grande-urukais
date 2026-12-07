import { NestFactory, Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe, ClassSerializerInterceptor } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import compression from 'compression';
import { AppModule } from './app.module';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    rawBody: true,
  });

  const config = app.get(ConfigService);
  const port = config.get<number>('app.port') || 3000;
  const apiPrefix = config.get<string>('app.apiPrefix') || 'api/v1';
  const corsOrigins = config.get<string[]>('app.corsOrigin') || ['*'];

  // Security
  app.use(helmet());
  app.use(compression());

  // CORS — browsers reject `Access-Control-Allow-Origin: *` together with
  // credentials, so only allow credentials for explicit origins.
  app.enableCors({
    origin: corsOrigins,
    credentials: !corsOrigins.includes('*'),
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  // Global prefix
  app.setGlobalPrefix(apiPrefix);

  // Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: false,
    }),
  );

  // Serialization
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  // Swagger — enabled by default outside production; in production set
  // SWAGGER_ENABLED=true explicitly if you want the docs exposed.
  const swaggerEnabled = config.get<boolean>('app.swaggerEnabled') ?? false;
  if (swaggerEnabled) {
    const swaggerConfig = new DocumentBuilder()
      .setTitle('Urukais Klick API')
      .setDescription('Backend API for Urukais Klick — NestJS + TypeScript')
      .setVersion('0.1.0')
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup(`${apiPrefix}/docs`, app, document);
  }

  // Global JWT guard (use @Public() to skip auth)
  const reflector = app.get(Reflector);
  app.useGlobalGuards(new JwtAuthGuard(reflector));

  await app.listen(port, '0.0.0.0');

  console.log(`\n🚀 Urukais Klick API running on http://localhost:${port}/${apiPrefix}`);
  if (swaggerEnabled) {
    console.log(`📚 Swagger docs at http://localhost:${port}/${apiPrefix}/docs`);
  }
  console.log('');
}

bootstrap();

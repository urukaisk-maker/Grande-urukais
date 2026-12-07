import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import config, { configValidationSchema } from './config/env.config';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { AddressesModule } from './modules/addresses/addresses.module';
import { CatalogModule } from './modules/catalog/catalog.module';
import { WishlistModule } from './modules/wishlist/wishlist.module';
import { ReviewsModule } from './modules/reviews/reviews.module';
import { OrdersModule } from './modules/orders/orders.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { HealthModule } from './modules/health/health.module';
import { AdminModule } from './modules/admin/admin.module';
import { RedisCacheModule, MessagingModule, StorageModule } from './infrastructure';
import { APP_FILTER } from '@nestjs/core';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config],
      // Fail fast at boot if required env vars (DATABASE_URL, JWT secrets…)
      // are missing or invalid — instead of silently falling back to defaults.
      validationSchema: configValidationSchema,
      validationOptions: { allowUnknown: true, abortEarly: false },
    }),
    DatabaseModule,
    AuthModule,
    AddressesModule,
    CatalogModule,
    WishlistModule,
    ReviewsModule,
    OrdersModule,
    PaymentsModule,
    HealthModule,
    AdminModule,
    RedisCacheModule,
    MessagingModule,
    StorageModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
})
export class AppModule {}

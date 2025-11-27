import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { authMiddleware } from './middleware/auth.middleware';
import { CatalogModule } from './catalog/catalog.module';

@Module({
  imports: [CatalogModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(authMiddleware).forRoutes('*');
  }
}

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import morgan from 'morgan';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const PORT = process.env.PORT || 3002;

  app.use(morgan('tiny'));

  await app.listen(PORT, () => {
    console.log(`Server running on http://localhost: ${PORT}...`);
  });
}
bootstrap();

import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { DishesModule } from './dishes.module'

async function bootstrap() {
  const app = await NestFactory.create(DishesModule)
  await app.listen(3030, '127.0.0.1')
}

void bootstrap()

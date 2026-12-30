import { Body, Controller, Get, Post } from '@nestjs/common'
import { DishesService } from './dishes.service'

@Controller('dishes')
export class DishesController {
  constructor(private readonly dishes: DishesService) {}

  @Get()
  list() {
    return this.dishes.list()
  }

  @Post()
  create(@Body() body: { title?: unknown; minutes?: unknown }) {
    return this.dishes.create(body?.title, body?.minutes)
  }
}

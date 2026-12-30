import { BadRequestException, ConflictException, Injectable } from '@nestjs/common'

type Dish = { id: number; title: string; minutes: number }

@Injectable()
export class DishesService {
  private readonly dishes: Dish[] = []
  private nextId = 1

  list() {
    return this.dishes
  }

  create(title: unknown, minutes: unknown) {
    if (typeof title !== 'string' || !title.trim()) {
      throw new BadRequestException('Введите название блюда')
    }
    if (title.trim().length > 100) {
      throw new BadRequestException('Название длиннее 100 символов')
    }
    if (typeof minutes !== 'number' || !Number.isInteger(minutes) || minutes < 1 || minutes > 1440) {
      throw new BadRequestException('Введите целое число минут от 1 до 1440')
    }
    const name = title.trim().toLowerCase()
    if (this.dishes.some(dish => dish.title.toLowerCase() === name)) {
      throw new ConflictException('Такое блюдо уже есть в списке')
    }
    const dish = { id: this.nextId++, title: title.trim(), minutes }
    this.dishes.push(dish)
    return dish
  }
}

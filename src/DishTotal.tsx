import type { Dish } from './App'

export function DishTotal({ dishes }: { dishes: Dish[] }) {
  const total = dishes.reduce((sum, dish) => sum + dish.minutes, 0)
  return <p>Все блюда вместе: {total} мин</p>
}

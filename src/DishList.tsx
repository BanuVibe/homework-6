import { Clock3, Search, Utensils } from 'lucide-react'
import type { Dish } from './App'

type Props = {
  dishes: Dish[]
  total: number
  query: string
  onQuery: (value: string) => void
  quickFirst: boolean
  onSort: (value: boolean) => void
}

export function DishList({ dishes, total, query, onQuery, quickFirst, onSort }: Props) {
  return <section>
    <h2>Мои блюда <span>{total}</span></h2>
    <div className="controls">
      <div className="search">
        <Search size={18} />
        <input type="search" aria-label="Поиск по названию" placeholder="Найти блюдо"
          value={query} onChange={event => onQuery(event.target.value)} />
      </div>
      <select aria-label="Сортировка" value={quickFirst ? 'quick' : 'original'}
        onChange={event => onSort(event.target.value === 'quick')}>
        <option value="original">По добавлению</option>
        <option value="quick">Сначала быстрые</option>
      </select>
    </div>
    {total === 0 && <p>Как называется блюдо и что желаете.</p>}
    {total > 0 && dishes.length === 0 && <p>Нет совпадений.</p>}
    <ul>{dishes.map(dish =>
      <li key={dish.id}>
        <Utensils size={21} />
        <strong>{dish.title}</strong>
        <small><Clock3 size={16} />{dish.minutes} мин</small>
      </li>
    )}</ul>
  </section>
}

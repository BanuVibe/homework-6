import { useEffect, useState } from 'react'
import { ChefHat } from 'lucide-react'
import { DishForm } from './DishForm'
import { DishList } from './DishList'
import { DishTotal } from './DishTotal'

export type Dish = { id: number; title: string; minutes: number }

export function App() {
  const [dishes, setDishes] = useState<Dish[]>([])
  const [query, setQuery] = useState('')
  const [quickFirst, setQuickFirst] = useState(false)
  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading')

  async function load() {
    setStatus('loading')
    try {
      const response = await fetch('/api/dishes')
      if (!response.ok) throw new Error('HTTP ' + response.status)
      setDishes(await response.json())
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }

  useEffect(() => { void load() }, [])

  async function addDish(title: string, minutes: number) {
    const response = await fetch('/api/dishes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, minutes }),
    })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    const saved: Dish = await response.json()
    setDishes(current => [...current, saved])
    setQuery('')
  }

  const term = query.trim().toLowerCase()
  const visible = dishes.filter(dish => dish.title.toLowerCase().includes(term))
  if (quickFirst) visible.sort((a, b) => a.minutes - b.minutes)

  return <>
    <header>
      <div><ChefHat size={26} />Домашнее меню</div>
      <h1>Что приготовить?</h1>
    </header>
    <main>
      <DishForm onAdd={addDish} disabled={status !== 'ready'} />
      {status === 'loading' && <p role="status">Загружаем блюда…</p>}
      {status === 'error' && <section role="alert">
        <p>Не удалось загрузить блюда.</p>
        <button onClick={load}>Повторить загрузку</button>
      </section>}
      {status === 'ready' && <DishList dishes={visible} total={dishes.length}
        query={query} onQuery={setQuery} quickFirst={quickFirst} onSort={setQuickFirst} />}
      {status === 'ready' && dishes.length > 0 && <DishTotal dishes={dishes} />}
    </main>
  </>
}

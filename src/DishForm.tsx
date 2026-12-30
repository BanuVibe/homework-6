import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'

interface Props {
  onAdd: (title: string, minutes: number) => Promise<void>
  disabled: boolean
}

export function DishForm({ onAdd, disabled }: Props) {
  const [title, setTitle] = useState('')
  const [minutes, setMinutes] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    const time = Number(minutes)
    if (!title.trim()) return setError('Введите название блюда')
    if (!Number.isInteger(time) || time < 1 || time > 1440) {
      return setError('Введите целое число минут от 1 до 1440')
    }
    setError('')
    setSaving(true)
    try {
      await onAdd(title.trim(), time)
      setTitle('')
      setMinutes('')
    } catch (reason) {
      const isDuplicate = reason instanceof Error && reason.message === 'HTTP 409'
      setError(isDuplicate
        ? 'Такое блюдо уже есть в списке'
        : 'Не удалось добавить блюдо. Повторите попытку.')
    } finally {
      setSaving(false)
    }
  }

  return <form noValidate onSubmit={submit}>
    <fieldset disabled={disabled || saving}>
      <label>Название блюда
        <input value={title} maxLength={100} placeholder="Например, сырники"
          onChange={e => { setTitle(e.target.value); setError('') }} />
      </label>
      <label>Время, мин
        <input type="number" min={1} max={1440} step={1} placeholder="20"
          value={minutes} onChange={e => { setMinutes(e.target.value); setError('') }} />
      </label>
      <button><Plus size={20} />{saving ? 'Сохраняем…' : 'Добавить'}</button>
    </fieldset>
    {error && <div role="alert">{error}</div>}
  </form>
}

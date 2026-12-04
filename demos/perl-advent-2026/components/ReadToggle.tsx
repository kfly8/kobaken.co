'use client'
import { createSignal, createMutation, http } from '@barefootjs/client'

export function ReadToggle(props: { id: number; read: boolean }) {
  const [read, setRead] = createSignal(props.read)
  const [, save] = createMutation(() =>
    http.post(`/entries/${props.id}/read`, { read: read() }),
  )

  const toggle = () => {
    setRead(!read())
    save().catch(() => setRead(!read()))
  }

  return (
    <button type="button" className="read" aria-pressed={read()} disabled={save.isPending()} onClick={toggle}>
      {read() ? '✓ Read' : 'Mark as read'}
    </button>
  )
}

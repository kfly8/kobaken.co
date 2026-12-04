---
aspect_ratio: 16:9
lang: en
---
<!-- {"key":"demo","layout":"demo"} -->
# How do you make just part of a UI interactive?

Is bringing in React the answer?

---

<!-- {"key":"tsx","layout":"title-body-code"} -->
# I want to write UI components in TSX

Encapsulating structure and behavior makes them reusable.

```tsx {3}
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
```

---

<!-- {"key":"perl","layout":"message"} -->
# But I want it to run on Perl

---

<!-- {"key":"template","layout":"title-body-code"} -->
# It runs, and the page stays Perl

With **BarefootJS**, TSX compiles to Perl templates, so the UI component is used from Perl.

```html {7}
% layout 'default';
<h1>Perl Advent Calendar</h1>
<ul class="entries">
% for my $e (@$entries) {
  <li>
    <span><%= $e->{title} %></span>
    <%= bf->island('ReadToggle', id => $e->{id}, read => $e->{read}) %>
  </li>
% }
</ul>
```

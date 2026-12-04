// Hydrates the Perl-rendered markup that the "demo" layout carries.
// Peitho mounts each slide in its own shadow root (or a plain section in
// published output), after the page has loaded, so the component's own
// document walk never sees it: rehydrate each slide's demo subtree instead.
import { rehydrateScope } from '@barefootjs/client/runtime'
import '../components/ReadToggle'

// No Perl server stands behind the slide: answer the toggle's POST locally.
const realFetch = window.fetch.bind(window)
window.fetch = (input: RequestInfo | URL, init?: RequestInit) =>
  String(input).startsWith('/entries/')
    ? Promise.resolve(new Response(null, { status: 204 }))
    : realFetch(input, init)

type Mounted = { root: ParentNode }
const w = window as unknown as { __peithoShadowRoots?: Mounted[] }

const mount = ({ root }: Mounted) => {
  const demo = root.querySelector<HTMLElement>('.demo')
  if (!demo || demo.dataset.mounted) return
  demo.dataset.mounted = '1'
  rehydrateScope(demo)
}

;(w.__peithoShadowRoots ?? []).forEach(mount)
document.addEventListener('peitho:shadow-mounted', (e) => mount((e as CustomEvent<Mounted>).detail))

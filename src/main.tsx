import { createRoot } from 'react-dom/client'
import Framework7 from 'framework7/bundle'
import Framework7React from 'framework7-react'
import 'framework7/css/bundle'
import 'framework7-icons/css/framework7-icons.css'
import './shared/base.css'
import Root from './Root'
import './pwa'

// Framework7.use registers a plugin. It is not a React hook.
// oxlint-disable-next-line react/rules-of-hooks
Framework7.use(Framework7React)

// Errors inside the React app go to the test-mode log (index.html) with the part of the page they came from
const report = (kind: string) => (error: unknown, info: { componentStack?: string }) => {
  const e = error as Error
  window.ykLog?.(`${kind} ${e?.stack ?? e}\n${info.componentStack ?? ''}`)
  if (kind === 'REACT CRASH') console.error(error)
}

createRoot(document.getElementById('root')!, {
  onUncaughtError: report('REACT CRASH'),
  onRecoverableError: report('react recovered'),
}).render(
  // No StrictMode: Framework7 starts its app once and does not expect the double start of development mode
  <Root />,
)

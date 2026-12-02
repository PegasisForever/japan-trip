/** Test mode, set up in index.html: switches from the address (?debug, ?nomap, ?noterrain, ?noglass) and the on-screen log */
interface Window {
  ykFlags?: Partial<Record<'debug' | 'nomap' | 'noterrain' | 'noglass', boolean>>
  ykLog?: (line: string) => void
}

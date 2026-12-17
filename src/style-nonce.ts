if (typeof document !== 'undefined') {
  const entry = document.getElementById('prism-browser')
  const nonce = entry instanceof HTMLScriptElement ? entry.nonce : ''
  if (nonce) {
    const create = document.createElement.bind(document)
    document.createElement = ((tagName: string, options?: ElementCreationOptions) => {
      const element = create(tagName, options)
      if (tagName.toLowerCase() === 'style') (element as HTMLStyleElement).nonce = nonce
      return element
    }) as typeof document.createElement
  }
}

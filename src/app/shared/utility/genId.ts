export const genId = (): number =>
  Number((crypto as any).randomUUID?.() ?? Math.random().toString(36).slice(2));
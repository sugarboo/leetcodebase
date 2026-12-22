export function minDeletion(s: string, k: number): number {
  const counts = Array.from<number>({ length: 26 }).fill(0)
  const baseCharCode = 'a'.charCodeAt(0)
  for (const char of s) {
    counts[char.charCodeAt(0) - baseCharCode]++
  }

  const frequencies = counts.filter(Boolean).sort((a, b) => a - b)

  return frequencies
    .slice(0, Math.max(0, frequencies.length - k))
    .reduce((accu, curr) => accu + curr, 0)
}

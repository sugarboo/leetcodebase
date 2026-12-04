export function firstMatchingIndex(s: string): number {
  const ans = -1
  const n = s.length
  for (let i = 0; i < Math.ceil(n / 2); i++) {
    if (s[i] === s[n - 1 - i]) {
      return i
    }
  }

  return ans
}

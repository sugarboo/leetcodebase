export function canAliceWin(n: number): boolean {
  let take = 10
  let turn = 0

  while (n >= take) {
    n -= take--
    turn++
  }

  return turn % 2 === 1
}

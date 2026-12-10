export function arrayChange(nums: number[], operations: number[][]): number[] {
  const n = nums.length
  const pos = new Map<number, number>()
  for (let i = 0; i < n; i++) {
    pos.set(nums[i], i)
  }

  for (const [original, replacement] of operations) {
    const index = pos.get(original)!
    if (index !== undefined) {
      nums[index] = replacement
      pos.delete(original)
      pos.set(replacement, index)
    }
  }

  return nums
}

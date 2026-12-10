import { describe, expect, it } from 'vitest'
import { arrayChange } from '../../code/medium/02295-replace-elements-in-an-array'

describe('replace elements in an array test case 🥇', () => {
  it('should return the expected result', () => {
    const nums = [1, 2, 4, 6]
    const operations = [[1, 3], [4, 7], [6, 1]]
    const result = arrayChange(nums, operations)
    const expected = [3, 2, 7, 1]
    expect(result).toStrictEqual(expected)
  })
})

describe('replace elements in an array test case 🥈', () => {
  it('should return the expected result', () => {
    const nums = [1, 2]
    const operations = [[1, 3], [2, 1], [3, 2]]
    const result = arrayChange(nums, operations)
    const expected = [2, 1]
    expect(result).toStrictEqual(expected)
  })
})

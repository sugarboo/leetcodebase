import { describe, expect, it } from 'vitest'
import { firstMatchingIndex } from '../../code/easy/03884-first-matching-character-from-both-ends'

describe('first matching character from both ends test case 🥇', () => {
  it('should return the expected result', () => {
    const s = 'abcacbd'
    const result = firstMatchingIndex(s)
    const expected = 1
    expect(result).toBe(expected)
  })
})

describe('first matching character from both ends test case 🥈', () => {
  it('should return the expected result', () => {
    const s = 'abc'
    const result = firstMatchingIndex(s)
    const expected = 1
    expect(result).toBe(expected)
  })
})

describe('first matching character from both ends test case 🥉', () => {
  it('should return the expected result', () => {
    const s = 'abcdab'
    const result = firstMatchingIndex(s)
    const expected = -1
    expect(result).toBe(expected)
  })
})

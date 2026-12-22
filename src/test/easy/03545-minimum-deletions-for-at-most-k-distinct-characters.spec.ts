import { describe, expect, it } from 'vitest'
import { minDeletion } from '../../code/easy/03545-minimum-deletions-for-at-most-k-distinct-characters'

describe('minimum deletions for at most k distinct characters test case 🥇', () => {
  it('should return the expected result', () => {
    const s = 'abc'
    const k = 2
    const result = minDeletion(s, k)
    const expected = 1
    expect(result).toBe(expected)
  })
})

describe('minimum deletions for at most k distinct characters test case 🥈', () => {
  it('should return the expected result', () => {
    const s = 'aabb'
    const k = 2
    const result = minDeletion(s, k)
    const expected = 0
    expect(result).toBe(expected)
  })
})

describe('minimum deletions for at most k distinct characters test case 🥉', () => {
  it('should return the expected result', () => {
    const s = 'yyyzz'
    const k = 1
    const result = minDeletion(s, k)
    const expected = 2
    expect(result).toBe(expected)
  })
})

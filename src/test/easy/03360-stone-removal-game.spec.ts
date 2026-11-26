import { describe, expect, it } from 'vitest'
import { canAliceWin } from '../../code/easy/03360-stone-removal-game'

describe('stone removal game test case 🥇', () => {
  it('should return the expected result', () => {
    const n = 12
    const result = canAliceWin(n)
    const expected = true
    expect(result).toBe(expected)
  })
})

describe('stone removal game test case 🥈', () => {
  it('should return the expected result', () => {
    const n = 1
    const result = canAliceWin(n)
    const expected = false
    expect(result).toBe(expected)
  })
})

describe('stone removal game test case 🥉', () => {
  it('should return the expected result', () => {
    const n = 50
    const result = canAliceWin(n)
    const expected = true
    expect(result).toBe(expected)
  })
})

import { describe, expect, it } from 'vitest'
import { trafficSignal } from '../../code/easy/03894-traffic-signal-color'

describe('traffic signal color test case 🥇', () => {
  it('should return the expected result', () => {
    const timer = 60
    const result = trafficSignal(timer)
    const expected = 'Red'
    expect(result).toBe(expected)
  })
})

describe('traffic signal color test case 🥈', () => {
  it('should return the expected result', () => {
    const timer = 5
    const result = trafficSignal(timer)
    const expected = 'Invalid'
    expect(result).toBe(expected)
  })
})

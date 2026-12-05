import { describe, expect, test } from '@jest/globals'
import { bin2dec, bin2hex, dec2bin, dec2hex, dec2oct, hex2bin, hex2dec, oct2dec } from './conversion'

describe('util/conversion', () => {
  test('dec2bin', () => {
    expect(dec2bin(15)).toEqual('1111')
  })
  test('dec2bin', () => {
    expect(dec2hex(15)).toEqual('f')
  })
  test('bin2dec', () => {
    expect(bin2dec('1111')).toEqual(15)
  })
  test('bin2hex', () => {
    expect(bin2hex('1111')).toEqual('f')
  })
  test('oct2dec', () => {
    expect(oct2dec('173')).toEqual(123)
  })
  test('dec2oct', () => {
    expect(dec2oct(123)).toEqual('173')
  })
  test('hex2bin', () => {
    expect(hex2bin('f')).toEqual('1111')
  })
  test('hex2dec', () => {
    expect(hex2dec('f')).toEqual(15)
  })
})

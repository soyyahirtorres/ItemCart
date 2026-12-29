import { describe, expect, test } from 'vitest'
import { add, multiply, subtract } from './math.helper'

describe('add', () => {
    test('should add two positives numbers', () => {
        // ! 1. Arrange
        const a = 1;
        const b = 2;

        //! 2. Act
        const result = add(a, b)


        //! 3. Assert
        expect(result).toBe(3)
    })

    test('Should add two negative numbers', () => {
        const c = 2;
        const d = 5;
        const result = add(c, d)
        expect(result).toBe(c + d)
    })
})

describe('Subtract', () => {
    test('Should subtract two positive number', () => {
        const a = 1;
        const b = 2;

        const result = subtract(a, b);
        expect(result).toBe(a - b);

    })
    test('Should add two negative numbers', () => {
        const b = 1;
        const c = 4;
        const result = subtract(b, c);
        expect(result).toBe(b - c)
    })
    describe('multiply', () => {
        test('Multiply', () => {
            const a = 2;
            const b = 3;
            const result = multiply(a, b)
            expect(result).toBe(a * b)
        })
        test('negative', () => {
            const c = 2
            const b = 6
            const result = multiply(c, b)
            expect(result).toBe(c * b)
        })
    })
})
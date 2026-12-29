import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { ItemCounter } from "./ItemCounter";

describe('ItemCounter', () => {

    test('Should render with default values', () => {
        const name = "Test Item"
        render(<ItemCounter name={name} />)
        expect(screen.getByText(name)).toBeDefined();
    })

    test('Should render with custom quantity', () => {
        const quantity = 10;
        render(<ItemCounter name="Nintendo switch" quantity={quantity} />)

        expect(screen.getByText(quantity)).toBeDefined();
    })

    test('Should increase count when +1 button is pressed', () => {
        render(<ItemCounter name="Nintendo switch" quantity={1} />)

        const [buttonAdd] = screen.getAllByRole('button');
        fireEvent.click(buttonAdd);
        expect(screen.getByText('2')).toBeDefined();
    })

    test('Should decrease count when -1 button is pressed', () => {
        //quantity = 5

        render(<ItemCounter name="Free fire" quantity={5} />)

        const [, buttonDecrease] = screen.getAllByRole('button')
        fireEvent.click(buttonDecrease)
        expect(screen.getByText('4')).toBeDefined()
    })

    test('Should not decrease count when -1 button is pressed and quantity is 1', () => {
        render(<ItemCounter name="Consola" quantity={1} />)

        const [, buttonDecrease] = screen.getAllByRole('button')
        fireEvent.click(buttonDecrease)
        expect(screen.getByText('1')).toBeDefined()
    })

    test('Should change to red when count is 1', () => {
        const quantity = 1;
        const name = "Nombre"
        render(<ItemCounter name={name} quantity={quantity} />)

        const itemText = screen.getByText(name)

        expect(itemText.style.color).toBe('red')


    })

    test('Should change to black when count is 1', () => {
        const quantity = 2;
        const name = "Nombre"
        render(<ItemCounter name={name} quantity={quantity} />)

        const itemText = screen.getByText(name)

        expect(itemText.style.color).toBe('black')


    })

})
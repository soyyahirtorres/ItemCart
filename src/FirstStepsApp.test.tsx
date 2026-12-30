import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, expectTypeOf, test, TestRunner, vi } from "vitest";
import { FirstStepsApp } from "./FirstStepsApp";
import { ItemCounter } from "./shopping-cart/ItemCounter";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const mockItemCounter = vi.fn((props: unknown) => {
    return <div data-testid="ItemCounter" />
})

vi.mock("./shopping-cart/ItemCounter", () => ({
    ItemCounter: (props: unknown) => mockItemCounter(props)
}))


/*vi.mock("./shopping-cart/ItemCounter", () => ({
    ItemCounter: () => <div data-testid="ItemCounter" />,
}))*/


describe('FirstStepsApp', () => {

    afterEach(() => {
        vi.clearAllMocks();
    });
    test('should match snapshot', () => {
        const { container } = render(<FirstStepsApp />)

        expect(container).toMatchSnapshot();
    })


    test('Should rende the correct number of ItemCounter Components', () => {
        render(<FirstStepsApp />)
        const ItemCounters = screen.getAllByTestId('ItemCounter')
        expect(ItemCounters.length).toBe(3)


        screen.debug();
    })

    test('should render ItemCounter with correct props', () => {
        render(<FirstStepsApp />)
        expect(mockItemCounter).toHaveBeenCalledTimes(3)
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: "Nintendo Switch",
            quantity: 2,

        });


    })
})
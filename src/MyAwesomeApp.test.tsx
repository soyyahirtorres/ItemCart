import { describe, expect, test } from "vitest";
import { MyAwesomeApp } from "./MyAwesomeApp";
import { render, screen } from '@testing-library/react'

describe('MyAwesomeApp', () => {
    test('Should render first name and lastname', () => {
        const { container } = render(<MyAwesomeApp />)
        //Mostrar solo html
        //console.log(container.innerHTML);
        screen.debug()

        const h1 = container.querySelector('h1');
        const h3 = container.querySelector('h3');

        //console.log(h1?.innerHTML)
        expect(h1?.innerHTML).toContain("Yahir")
        expect(h3?.innerHTML).toContain("Torres")

    })

    test('Should render first name and lastname -- Screen', () => {
        render(<MyAwesomeApp />)
        screen.debug()

        /*const h1 = screen.getByRole('heading', {
            level: 1,
        })*/

        const h1 = screen.getByTestId('firstLabel')
        expect(h1.innerHTML).toContain('Yahir')

    })

    test('Should match snapshot', () => {
        const { container } = render(<MyAwesomeApp />);

        expect(container).toMatchSnapshot()
    })

    test('Should match snapshots  -screen', () => {
        render(<MyAwesomeApp />)
        expect(screen.getByTestId('SnapSHot')).toMatchSnapshot()
    })
})
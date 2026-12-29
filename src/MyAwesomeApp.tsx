import type { CSSProperties } from "react";


const name = "Yahir";
const lastName = "Torres Gervacio";

const games = ["Free", "Carlos Duarte"];

const address = {
    code: "ABC-123",
    country: "Canada"
};

const myStyle: CSSProperties = {
    backgroundColor: "red",
    borderRadius: 10,
    padding: 10,
    marginTop: 20
}

export function MyAwesomeApp() {


    return (
        <div data-testid='SnapSHot'>
            <h1 data-testid="firstLabel">{name}</h1>
            <h3>{lastName}</h3>


            <p>{games.join(", ")}</p>

            <p style={myStyle}
            >{JSON.stringify(address)}</p>
        </div>
    )
}
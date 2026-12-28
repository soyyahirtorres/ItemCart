import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart {
    productName: string,
    quantity: number;
}


const itemsInCart: ItemInCart[] = [
    { productName: "Nintendo Switch", quantity: 2 },
    { productName: "Pro Controller", quantity: 4 },
    { productName: "Super Smash", quantity: 9 }
]

export function FirstStepsApp() {



    return (
        <>

            {

                itemsInCart.map(({ productName, quantity }) => (
                    <ItemCounter key={productName} name={productName} quantity={quantity} />

                ))
            }











            {     /*   <h1>Carrito de compras</h1>
            <ItemCounter name="Nintendo" quantity={2} />
            <ItemCounter name="Smash 2" quantity={1} />
            <ItemCounter name="Plantas Vs Zombies" quantity={5} />*/}





        </>
    )
}
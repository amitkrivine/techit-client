import { FunctionComponent, useEffect, useState } from "react";
import Navbar from "./Navbar";
import Product from "../interfaces/Product";
import { getUserCart, removeFromCart } from "../services/cartService";
import Swal from "sweetalert2";

interface CartProps {
    
}
 
const Cart: FunctionComponent<CartProps> = () => {
    const [productsInCart, setProductsInCart] = useState<Product[]>([]);

    useEffect(() => {
        getUserCart()
        .then((response) => {
            setProductsInCart(response.data[0].products);
        })
        .catch((error) => console.log(error))
    })
    return <div className="container">
        {productsInCart.length ? (
            productsInCart.map((product: Product) => (
                <div className="card mb-3" style={{maxWidth: "540px"}} key={product.id}>
                    <div className="row g-0">
                        <div className="col-md-4">
                        <img src={product.image} className="img-fluid rounded-start" alt="..."/>
                        </div>
                        <div className="col-md-8">
                            <div className="card-body">
                                <h5 className="card-title">{product.name}</h5>
                                <p className="card-text">{product.description}</p>
                                <p className="card-text"><small className="text-body-secondary">{product.price} $</small></p>
                            </div>
                        </div>
                        <div>
                            <button className="btn btn-danger m-2" onClick={() => removeFromCart(product.id as string)}><i className="fa-solid fa-trash-can"></i></button>
                        </div>
                    </div>
                </div>
            ))
        ) : (
            <p>There are no products in the cart</p>
        )}
    </div>;
}
 
export default Cart;
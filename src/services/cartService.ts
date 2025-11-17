import axios from "axios";
import Product from "../interfaces/Product";
import Swal from "sweetalert2";

const api: string = process.env.REACT_APP_API + "/carts";
const productsApi: string = process.env.REACT_APP_API + "/products";

////// cart creation (on register)
export function createCart(userId: string){
    return axios.post(api, {userId, products: [], active: true});
}


////// add to cart
export async function addToCart(product: Product){
    try {
        // get userId from session storage
        const userId = sessionStorage.getItem("userId");
    
        //get user cart from userId
        const userCart = await axios.get(`${api}?userId=${userId}&&active=true`);

        // add to product array the wanted product
        userCart.data[0].products.push(product);

        // decrease quantity of added product

        // update cart in db.json
        return axios.patch(`${api}/${userCart.data[0].id}`, {products: userCart.data[0].products});

    }
    catch (error) {
        console.log(error);
    }
}


////// get user cart
export function getUserCart() {
    // get userId from session storage
    const userId = sessionStorage.getItem("userId");

    // get user cart from userId
    return axios.get(`${api}?userId=${userId}&&active=true`);
}


////// remove item from cart
export async function removeFromCart(productId: string) {
    try {
        // get user cart
        const userId = sessionStorage.getItem("userId");
        const userCart = await axios.get(`${api}?userId=${userId}&&active=true`);

        // filter out the product to remove
        const updatedProducts = userCart.data[0].products.filter(
            (product: Product) => product.id !== productId
        );

        // update cart in db.json
        return axios.patch(`${api}/${userCart.data[0].id}`, {
            products: updatedProducts
        });

    } catch (error) {
        console.log(error);
        Swal.fire({
            title: "Oops...",
            text: "Failed to remove product from cart",
            icon: "error"
        })
    }
}
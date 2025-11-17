import { FunctionComponent, useEffect, useState } from "react";
import Navbar from "./Navbar";
import { getAllProducts } from "../services/productsService";
import Product from "../interfaces/Product";
import { getUserById } from "../services/usersService";
import AddProductModal from "./AddProductModal";
import DeleteProductModal from "./DeleteProductModal";
import UpdateProductModal from "./UpdateProductModal";
import { addToCart } from "../services/cartService";
import Swal from "sweetalert2";

interface ProductsProps {
    
}
 
const Products: FunctionComponent<ProductsProps> = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [productsChanged, setProductsChanged] = useState<boolean>(false);
    const [productId, setProductId] = useState<string>("");
    const [isAdmin, setIsAdmin] = useState<boolean>(false);

    useEffect(() => {
        getUserById()
        .then((response) => setIsAdmin(response.data.isAdmin))
        .catch((error) => console.log(error))
    }, [])

    useEffect(() => {
        getAllProducts()
        .then((response) => setProducts(response.data))
        .catch((error) => console.log(error))
    }, [productsChanged]);

    const refresh = () => setProductsChanged(!productsChanged);

    const [showAdd, setShowAdd] = useState<boolean>(false);
    const [showDelete, setShowDelete] = useState<boolean>(false);
    const [showUpdate, setShowUpdate] = useState<boolean>(false);
    

    return <>
    <Navbar/>
    <div className="container">
        <h4 className="display-4 my-3 text-center">PRODUCTS</h4>
        {isAdmin && (
            <button className="btn btn-success ms-2 mb-4" onClick={() => setShowAdd(true)}><i className="fa-solid fa-plus"></i> Add Product</button>
        )}

        {products.length ? (
            <div className="row justify-content-center">
            {products.map((product : Product) => (
                <div className="card col-md-3 mx-3 mb-4" key={product.id}>
                    <img src={product.image} className="card-img-bottom pt-3" alt={product.name} style={{objectFit: "contain", maxHeight: "200px"}}/>
                    <div className="card-body px-2">
                        <p className="card-text text-center"><small className="text-body-secondary">{product.category}</small></p>
                        <h5 className="card-title text-center fw-bold">{product.name}</h5>
                        <p className="card-text">{product.description}</p>
                        <p className="card-text text-success">{product.price} $</p>
                        <div>
                            {!product.quantity && (
                                <p className="card-text text-center"><small className="text-danger">Out of stock!</small></p>
                            )}
                        </div>
                        <div className="d-flex justify-content-between">
                            <button className="btn btn-primary" disabled={!product.quantity} onClick={() => {
                                addToCart(product)
                                    .then(() => {
                                        Swal.fire({
                                            title: "Yay!",
                                            text: "Product added to cart",
                                            icon: "success"
                                        })
                                    })
                                    .catch((error) => {
                                        console.log(error);
                                        Swal.fire({
                                            title: "Oops...",
                                            text: "Something went wrong, the product was not added to the cart",
                                            icon: "error"
                                        })
                                    })
                            }}><i className="fa-solid fa-cart-shopping"></i> Add to cart</button>
                            {isAdmin && (
                                <div>
                                    <button className="btn btn-warning ms-2 me-1" onClick={() => {
                                        setProductId(product.id as string);
                                        setShowUpdate(true);
                                    }}><i className="fa-solid fa-pen"></i></button>
                                    <button className="btn btn-danger" onClick={() => {
                                        setProductId(product.id as string);
                                        setShowDelete(true);
                                    }}><i className="fa-solid fa-trash-can"></i></button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ))}
            </div>
        ) : (
            <p>There are no available products</p>
        )}
    </div>
        <AddProductModal show={showAdd} onHide={() => {
            setShowAdd(false);
            refresh();
        }}/>
        <DeleteProductModal show={showDelete} productId={productId} onHide={() => {
            setShowDelete(false);
            refresh();
        }}/>
        <UpdateProductModal show={showUpdate} productId={productId} onHide={() => {
            setShowUpdate(false);
            refresh();
        }}/>

    </>;
}
 
export default Products;
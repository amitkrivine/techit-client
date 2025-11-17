import { FunctionComponent } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Cart from "./Cart";

interface NavbarProps {
    
}
 
const Navbar: FunctionComponent<NavbarProps> = () => {
    const navigate = useNavigate();
    return <>
    <nav className="navbar navbar-expand-lg bg-body-tertiary bg-dark" data-bs-theme="dark">
        <div className="container-fluid">
            <NavLink className="navbar-brand text-warning" to="/home">TechIt</NavLink>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                        <NavLink className="nav-link" aria-current="page" to="/products">Products</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/profile">Profile</NavLink>
                    </li>
                </ul>
                <div>
                    <button className="btn btn-outline-warning d-inline-flex me-2" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasExample" aria-controls="offcanvasExample">Cart</button>
                    <button
                    className="btn btn-outline-danger d-inline-flex" type="submit" onClick={() => {
                        navigate("/");
                        sessionStorage.removeItem("userId");
                    }}>
                    Logout
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <div className="offcanvas offcanvas-start" tabIndex={-1} id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
        <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="offcanvasExampleLabel">YOUR CART</h5>
            <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body">
            <div>
                <Cart/>
            </div>
            <button className="btn btn-primary">Proceed To Checkout</button>
        </div>
    </div>
    </>;
}
 
export default Navbar;
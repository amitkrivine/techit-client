import { useFormik } from "formik";
import { FunctionComponent } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as yup from "yup";
import { addUser } from "../services/usersService";
import Swal from "sweetalert2";
import { createCart } from "../services/cartService";

interface RegisterProps {
    
}
 
const Register: FunctionComponent<RegisterProps> = () => {
    const navigate = useNavigate();
    const formik = useFormik({
        initialValues: {name: "", email: "", password: ""},
        validationSchema: yup.object({
            name: yup.string().required().min(2),
            email: yup.string().email().required().min(5),
            password: yup.string().required().min(6)
        }),
        onSubmit: (values) => {
            addUser({...values, isAdmin: false})
                .then((response) => {
                    console.log(response);
                    if (response.status == 201) {
                        sessionStorage.setItem("userId", response.data.id);
                        navigate("/home");
                        createCart(response.data.id)
                            .then(() => console.log("Cart created successfully"))
                            .catch((error) => console.log(error))
                    } else {
                        Swal.fire({
                            title: "Oops...",
                            text: "Check the entered details and try again",
                            icon: "error"
                        });
                    }
                })
                .catch((error) => console.log(error));
        }
    });
    return <>
    <div className="container text-center">
        <h4 className="display-4 my-3">REGISTER</h4>
        <form onSubmit={formik.handleSubmit} className="w-75 m-auto">
            <div className="form-floating mb-3">
                <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="John Doe"/>
                <label htmlFor="name">Full Name</label>
                {formik.touched.name && formik.errors.name && (
                    <p className="text-danger">{formik.errors.name}</p>
                )}
            </div>            
            <div className="form-floating mb-3">
                <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="name@example.com"/>
                <label htmlFor="email">Email address</label>
                {formik.touched.email && formik.errors.email && (
                    <p className="text-danger">{formik.errors.email}</p>
                )}
            </div>
            <div className="form-floating mb-3">
                <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}                    
                    placeholder="Password"/>
                <label htmlFor="password">Password</label>
                {formik.touched.password && formik.errors.password && (
                    <p className="text-danger">{formik.errors.password}</p>
                )}
            </div>
            <button type="submit" className="btn btn-warning py-2 w-75 mb-3" disabled={!formik.isValid || !formik.dirty}>Register</button>
        </form>
         <Link to={"/"}>Already a user? Login here</Link>
    </div>
    </>;
}
 
export default Register;
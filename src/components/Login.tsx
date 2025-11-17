import { useFormik } from "formik";
import { FunctionComponent } from "react";
import * as yup from "yup";
import { checkUser } from "../services/usersService";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

interface LoginProps {
    
}
 
const Login: FunctionComponent<LoginProps> = () => {
    const navigate = useNavigate();
    const formik = useFormik({
        initialValues: {email: "", password: ""},
        validationSchema: yup.object({
            email: yup.string().email().required().min(5),
            password: yup.string().required().min(8)
        }),
        onSubmit: (values) => {
            checkUser(values)
                .then((resolve) => {
                    console.log(resolve);
                    if (resolve.data.length) {
                        sessionStorage.setItem("userId", resolve.data[0].id);
                        navigate("/home");
                    } else {
                        Swal.fire({
                            title: "Oops...",
                            text: "Wrong email or password",
                            icon: "error"
                        });
                    }
                })
                .catch((error) => console.log(error));
        }
    });
    return <>
    <div className="container text-center">
        <h4 className="display-4 my-3">LOGIN</h4>
        <form onSubmit={formik.handleSubmit} className="w-75 m-auto">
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
            <button type="submit" className="btn btn-info py-2 w-75 mb-3" disabled={!formik.isValid || !formik.dirty}>Login</button>
        </form>
         <Link to={"/register"}>New user? Register here</Link>
    </div>
    </>;
}
 
export default Login;
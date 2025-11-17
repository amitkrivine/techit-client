import { FunctionComponent, useEffect, useState } from "react";
import Navbar from "./Navbar";
import User from "../interfaces/User";
import { getUserById } from "../services/usersService";

interface ProfileProps {
    
}
 
const Profile: FunctionComponent<ProfileProps> = () => {
    const [user, setUser] = useState<User>({
        name: "", email: "", password: ""
    });
    useEffect(() => {
        getUserById()
        .then((resolve) => setUser(resolve.data))
        .catch((error) => console.log(error))
    }, [])
    return <>
    <Navbar/>
    <h4 className="display-4 my-3 text-center">PROFILE</h4>

    <div className="card m-auto justify-content-center align-items-center" style={{width: "70%"}}>
    <img src="userIcon.png" className="card-img-top rounded-circle mt-4" alt="..." style={{maxWidth : "100px"}}/>
    <div className="card-body text-center">
        <h5 className="card-title">{user.name}</h5>
        <p className="card-text">Email: {user.email}</p>
        {user.isAdmin ? (
            <p className="text-success">You are an admin user</p>
        ) : (
            <p className="text-danger">You are not an admin</p>
        )}
    </div>
    </div>



    </>;
}
 
export default Profile;
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/user/Home";
import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";


export const router = createBrowserRouter([
    {
        path:"/",
        element:<MainLayout/>,
        children:[
            {index:true,element:<Home/>},
            {path:"/register",element:<Register/>},
            {path:"/login",element:<Login/>},
        ]
    }
])
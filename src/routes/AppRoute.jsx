import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/user/Home";
import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";
import ProtectedRoute from "../components/common/ProtectedRoute";
import Profile from "../pages/user/Profile";
import Products from "../pages/user/Products";


export const router = createBrowserRouter([
    {
        path:"/",
        element:<MainLayout/>,
        children:[
            {index:true,element:<Home/>},
            {path:"/register",element:<Register/>},
            {path:"/login",element:<Login/>},
            {path:"/products",element:<Products/>},
            {
                path:"profile",
                element:(
                    <ProtectedRoute>
                        <Profile/>
                    </ProtectedRoute>
                )
            }   
        ]
    }
])
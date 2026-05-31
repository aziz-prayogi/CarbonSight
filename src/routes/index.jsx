import { createBrowserRouter } from "react-router-dom";
import Template from "../Template";
import Dashboard from "../pages/Dashboard";
import Home from "../pages/Home";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Template />, 
        children: [
            {
                path: "/",
                element: <Home />, 
            },
            {
                path: "/dashboard",
                element: <Dashboard />, 
            },
        ]
    }
]);
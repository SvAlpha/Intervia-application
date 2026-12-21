import { createBrowserRouter } from "react-router"
import Login from "./features/auth/pages/Login.jsx"
import Register from "./features/auth/pages/Register.jsx"
import Protected from "./features/auth/components/Protected.jsx"
import Home from "./features/Interview/pages/Home.jsx"
import Report from "./features/Interview/pages/Report.jsx"

export const router = createBrowserRouter([
    {
        path:'/login',
        element:<Login/>
    },
    {
        path:'/register',
        element:<Register/>
    },
    {
        path:'/',
        element:<Protected><Home/></Protected>
    },{
        path:'/report/:reportId',
        element:<Protected><Report/></Protected>
    }
])
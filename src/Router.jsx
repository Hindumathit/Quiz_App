import {createBrowserRouter,RouterProvider} from "react-router-dom";
import Home from "./MainComponent/Home.jsx"
import Welcome from "./MainComponent/Welcome.jsx";
import Signup from "./MainComponent/Signup.jsx";
import Login from "./MainComponent/Login.jsx";
import Quiz from "./Quiz/Quiz.jsx";
import Result from "./Quiz/Result.jsx"
let router=createBrowserRouter([
    {
        path:"/",
        element:<Home></Home>,
        children:[
            {
                index:true,
                element:<Welcome></Welcome>
            },{
                path:"signup",
                element:<Signup></Signup>
            },{
                path:"login",
                element:<Login></Login>
            }
        ]
    },
    {
        path:"/quiz",
        element:<Quiz></Quiz>,
        
    },{
        path:"/result",
        element:<Result></Result>
    }
])
const Router=()=>{
    return(
       <div>
        <RouterProvider router={router}></RouterProvider>
       </div>
    )
}
export default Router

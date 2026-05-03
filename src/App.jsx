import Scheduler from "./Scheduler"
import './App.css'
import { Outlet } from "react-router-dom"
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Navbar from "./Navbar";
const Layout=()=>{
  return(
    <>
   <Navbar/>
   <Outlet/>
  </>
  )
}
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // Wrap pages with Navbar
    children: [
      { path: "", element: <Home /> },
      { path: "about", element: <About /> },
      { path: "generate", element: <Scheduler /> },
    ],
  },
]);
function App() {
  return (
    <>
     <RouterProvider router={router}/>
    </>
  );
}

export default App;
//added a comment//
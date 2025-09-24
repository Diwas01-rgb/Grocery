import App from "../App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Process from "../Pages/Process";
import Contact from "../Pages/Contact";

const Router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "process", element: <Process /> },
      { path: "contact", element: <Contact /> }
    ]
  }
]);

const Route = () => <RouterProvider router={Router} />;
export default Route;

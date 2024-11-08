import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Statistics from "../pages/Statistics";
import Dashboard from "../pages/Dashboard";
import About from "../pages/About";
import AllAccessories from "../components/AllAccessories/AllAccessories";
import ProductDetails from './../pages/ProductDetails';

const routes = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout></MainLayout>,
    children: [
      {
        path: '/',
        element: <Home></Home>,
        loader: () => fetch('../categories.json'),
        children: [
          {
            path: '/',
            loader: () => fetch('../AllAccessories.json'),
            element: <AllAccessories></AllAccessories>,
          },
          {
            path: '/category/:category',
            loader: () => fetch('../AllAccessories.json'),
            element: <AllAccessories></AllAccessories>,
          }
        ]
      },
      {
        path: '/product/:product_id',
        loader: () => fetch('../AllAccessories.json'),
        element: <ProductDetails></ProductDetails>,
      },
      {
        path: '/Statistics',
        element: <Statistics></Statistics>,
      },
      {
        path: '/Dashboard',
        element: <Dashboard></Dashboard>,
      },
      {
        path: '/About',
        element: <About></About>,
      }
    ]
  }

])
export default routes;
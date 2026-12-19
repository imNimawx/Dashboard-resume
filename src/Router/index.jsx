import { createBrowserRouter, Outlet } from "react-router-dom";

import Layout from "../Layout";
import Auth from "../Pages/Auth";

import Brand from "../Pages/Brand";
import CreateBrand from "../Pages/Brand/Create";
import GetAllBrand from "../Pages/Brand/GetAll";
import UpdateBrand from "../Pages/Brand/Update";

import Category from "../Pages/Category";
import CreateCategory from "../Pages/Category/Create";
import GetAllCategory from "../Pages/Category/GetAll";
import UpdateCategory from "../Pages/Category/Update";

import CreateComment from "../Pages/Comments/Create";
import GetAllComment from "../Pages/Comments/GetAll";
import UpdateComment from "../Pages/Comments/Update";

import Home from "../Pages/Home";

import Product from "../Pages/Product";
import CreateProduct from "../Pages/Product/Create";
import GetAllProduct from "../Pages/Product/GetAll";
import UpdateProduct from "../Pages/Product/Update";

import CreateProductVarient from "../Pages/ProductVarient/Create";
import GetAllProductVarient from "../Pages/ProductVarient/GetAll";
import UpdateProductVarient from "../Pages/ProductVarient/Update";

import CreateSlider from "../Pages/Slider/Create";
import GetAllSlider from "../Pages/Slider/GetAll";
import UpdateSlider from "../Pages/Slider/Update";

import Users from "../Pages/User";
import GetAllUser from "../Pages/User/GetAll";
import UpdateUser from "../Pages/User/Update";

import CreateVarient from "../Pages/Varients/Create";
import GetAllVarient from "../Pages/Varients/GetAll";
import UpdateVarient from "../Pages/Varients/Update";

import ProtectedRoute from "../Components/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Auth />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "brand",
        element: <Brand />,
        children: [
          {
            index: true,
            element: <GetAllBrand />,
          },
          {
            path: "create",
            element: <CreateBrand />,
          },
          {
            path: "update/:id",
            element: <UpdateBrand />,
          },
        ],
      },
      {
        path: "category",
        element: <Category />,
        children: [
          {
            index: true,
            element: <GetAllCategory />,
          },
          {
            path: "create",
            element: <CreateCategory />,
          },
          {
            path: "update/:id",
            element: <UpdateCategory />,
          },
        ],
      },
      {
        path: "product",
        element: <Product />,
        children: [
          {
            index: true,
            element: <GetAllProduct />,
          },
          {
            path: "create",
            element: <CreateProduct />,
          },
          {
            path: "update/:id",
            element: <UpdateProduct />,
          },
        ],
      },
      {
        path: "users",
        element: <Users />,
        children: [
          {
            index: true,
            element: <GetAllUser />,
          },
          {
            path: "update/:id",
            element: <UpdateUser />,
          },
        ],
      },
      {
        path: "comments",
        element: <Outlet />,
        children: [
          {
            index: true,
            element: <GetAllComment />,
          },
          {
            path: "create",
            element: <CreateComment />,
          },
          {
            path: "update/:id",
            element: <UpdateComment />,
          },
        ],
      },
      {
        path: "product-variant",
        element: <Outlet />,
        children: [
          {
            index: true,
            element: <GetAllProductVarient />,
          },
          {
            path: "create",
            element: <CreateProductVarient />,
          },
          {
            path: "update/:id",
            element: <UpdateProductVarient />,
          },
        ],
      },
      {
        path: "slider",
        element: <Outlet />,
        children: [
          {
            index: true,
            element: <GetAllSlider />,
          },
          {
            path: "create",
            element: <CreateSlider />,
          },
          {
            path: "update/:id",
            element: <UpdateSlider />,
          },
        ],
      },
      {
        path: "variants",
        element: <Outlet />,
        children: [
          {
            index: true,
            element: <GetAllVarient />,
          },
          {
            path: "create",
            element: <CreateVarient />,
          },
          {
            path: "update/:id",
            element: <UpdateVarient />,
          },
        ],
      },
    ],
  },
]);

export default router;

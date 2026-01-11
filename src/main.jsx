import React from "react";
import ReactDOM from "react-dom/client";
import { 
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider 
} from "react-router-dom";

import "./index.css";

import MainLayout from "./components/Layout/MainLayout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Dashboard from "./Pages/Admin/Dashboard";
import AdminLayout from "./components/Layout/AdminLayout";
import HomeBannerside from "./Pages/Admin/Homebanner/HomeBannerside";
import ProductSize from "./Pages/Admin/Product/AddSize";
import Category from "./Pages/Admin/Category/Category";
import SubCategory from "./Pages/Admin/Category/SubCategory";
import SubCategoryList from "./Pages/Admin/Category/SubCategoryList";
import CategoryList from "./Pages/Admin/Category/CategoryList";
import ProductWeight from "./Pages/Admin/Product/ProductWeight";
import AddRAM from "./Pages/Admin/Product/AddRAM";
import ProductUpload from "./Pages/Admin/Product/ProductUpload";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
    <Route path="/" element={<MainLayout />}>
      <Route path="" element={<Home />} />
      <Route path="/about" element={<About />} />
    </Route>
     <Route path="/Admin" element={<AdminLayout />}>
      <Route path="/Admin" element={<Dashboard />} />
      <Route path="/Admin/AddHomeBanner" element={<HomeBannerside />} />
      <Route path="/Admin/AddProductSize" element={<ProductSize />} />
      <Route path="/Admin/AddProductCategory" element={<Category />} />
      <Route path="/Admin/AddProductSubCategory" element={<SubCategory />} />
      <Route path="/Admin/SubCategoryList" element={<SubCategoryList />} />
      <Route path="/Admin/CategoryList" element={<CategoryList/>}/>
      <Route path="/Admin/ProductWeight" element={<ProductWeight/>}/>
      <Route path="/Admin/ProductRams" element={<AddRAM/>}/>
      <Route path="/Admin/ProductUpload" element={<ProductUpload/>}/>
      
    </Route>
    </>
  )
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
     <RouterProvider router={router} /> 
  </React.StrictMode>
);

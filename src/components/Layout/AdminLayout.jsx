import React from 'react'
import AdminHeader from './AdminHeader'
import { NavLink } from 'react-router-dom'
import AdminSideBar from './AdminSideBar'
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
 import { FaHome, FaBox, FaUsers, FaCog } from "react-icons/fa";
import { Fa42Group } from 'react-icons/fa6'
function AdminLayout() {



 const menuData = [
  {
    title: "Dashboard",
    path: "/admin",
    icon: <FaHome />
  },
  {
    title: "Products",
    icon: <FaBox />,
    children: [
      {
        title: "All Products",
        path: "/admin/products"
      },
      {
        title: "Product Upload",
        path: "/admin/ProductUpload"
      },
      {
        title: "Add Product Size",
        path: "/admin/AddProductSize"
      }
      ,
      {
        title: "Add Product Weight ",
        path: "/admin/ProductWeight"
      }
      ,
      {
        title: "Add Product RAMSs",
        path: "/admin/ProductRams"
      }
      ,
      
    ]
  },
  {title:"Category",
    icon:<Fa42Group/>,
    children:[
      {
        title: "Add a Category",
        path: "/admin/AddProductCategory"
      },
       {
        title: "Category List",
        path: "/admin/CategoryList"
      }
      ,
      {
        title: "Add a Sub Category",
        path: "/admin/AddProductSubCategory"
      }
      ,
      {
        title: "Sub Category List",
        path: "/admin/SubCategoryList"
      }
    ]
  },
  {
    title: "Users",
    icon: <FaUsers />,
    children: [
      {
        title: "All Users",
        path: "/admin/users"
      }
    ]
  },
  {
    title: "Settings",
    path: "/admin/settings",
    icon: <FaCog />
  }
];



 const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (title) => {
    setOpenMenu(openMenu === title ? null : title);
  };


  return (
   <>
   <AdminHeader/>
   <div className="flex">
      
      {/* FIXED SIDEBAR */}
      <aside className="fixed left-0 top-[65px] h-screen w-64 bg-white  p-4">
        

    <nav className="space-y-2">
        {menuData.map((menu, index) => (
          <div key={index}>
            
            {/* MAIN MENU */}
            {menu.children ? (
              <button
                onClick={() => toggleMenu(menu.title)}
                className="flex w-full items-center justify-between p-2 rounded hover:bg-gray-200"
              >
                <span className="flex items-center gap-2">
                  {menu.icon} {menu.title}
                </span>
                <span>{openMenu === menu.title ? "-" : ">"}</span>
              </button>
            ) : (
              <NavLink
                to={menu.path}
                className="flex items-center gap-2 p-2 rounded hover:bg-gray-200"
              >
                {menu.icon} {menu.title}
              </NavLink>
            )}

            {/* SUB MENU */}
            {menu.children && openMenu === menu.title && (
              <div className="ml-6 mt-1 space-y-1">
                {menu.children.map((sub, subIndex) => (
                  <NavLink
                    key={subIndex}
                    to={sub.path}
                    className="block p-2 text-sm rounded hover:bg-gray-200"
                  >
                    {sub.title}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="ml-64 min-h-screen w-full p-6 pt-[100px] bg-gray-100 overflow-y-auto">
        <Outlet />
      </main>

    </div>
   </>
  )
}

export default AdminLayout

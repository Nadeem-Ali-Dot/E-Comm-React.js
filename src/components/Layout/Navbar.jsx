import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {

const navLinks = [
  { name: "Deals", icon: "🔥" ,link:""},
  { name: "Home", dropdown: [{name:"Home 1",link:""},{name:"Home 2",link:""}] },
  { name: "About" ,link:"/about" },
  { name: "Shop", dropdown: [ {name:"Shop Grid",link:""}, {name:"Shop List",link:""}] },
  {
    name: "Vendors",
    dropdown: [ 
      { name:"Vendors Grid",link:""},
      {name:"Vendors List",link:""},
      {name:"Vendor Details 01",link:""},
      {name:"Vendor Details 02",link:""},
      {name:"Vendor Dashboard",link:""},
      {name:"Vendor Guide",link:""},
    ],
  },
  { name: "Mega menu",link:"" },
  { name: "Blog", dropdown: [ {name:"Blog Grid",link:""}, {name:"Blog List",link:""}] },
  { name: "Pages", dropdown: [{name:"Contact" ,link:""}, {name:"FAQ",link:""}] },
  { name: "Contact" ,link:""},
];



  const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <nav className="border-b bg-white">
      <div className="max-w-7xl mx-auto flex items-center px-4 py-3 gap-6">

   
        <button className="flex items-center gap-2 bg-green-500 text-white px-5 py-3 rounded-md">
          ⬜ Browse Categories
        </button>

       <div>
        <ul className="flex items-center gap-6 text-gray-700 font-medium" >
          {navLinks.map((item, index) => (
            <li
              key={index}
              className="relative"
              onMouseEnter={() => setOpenDropdown(index)}
            //  
            >
              <button className="flex items-center gap-1 hover:text-green-500">
                {item.icon && <span>{item.icon}</span>}
                <navLinks to={item.link}> {item.name}</navLinks>
                {item.dropdown && <span>▾</span>}
              </button>

          
              {item.dropdown && openDropdown === index && (
                <ul className="absolute top-8 left-0 bg-white shadow rounded-md w-56 py-2 z-50 border border-gray-200"   onMouseLeave={() => setOpenDropdown(null)}>
                  {item.dropdown.map((drop, i) => (
                    
                    <li   
                      key={i}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer hover:text-green-600"
                    > 
              
                      {<navLinks to={drop.link}>{drop.name}</navLinks>}
                    
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
</div>
 
        <div className="ml-auto flex items-center gap-3">
          <span className="text-2xl">🎧</span>
          <div>
            <p className="text-green-500 font-bold text-lg leading-none">
              1900 - 888
            </p>
            <p className="text-xs text-gray-500">
              24/7 Support Center
            </p>
          </div>
        </div>

      </div>
    </nav>
  );
}

import Navbar from "./Navbar";

export default function Header() {
  return (
    <>
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto flex items-center gap-6 py-5 px-4">
        
        {/* Logo */}
        <figure className="shrink-0">
          <img src="/logo/logo.svg" alt="Nest Mart" className="h-10" />
        </figure>

        {/* Search Bar */}
        <div className="flex items-center border border-green-400 rounded-md overflow-hidden w-full max-w-[700px]">
          <select className="h-11 px-4 text-sm outline-none border-r bg-white">
            <option>All Categories</option>
            <option>Fruits</option>
            <option>Vegetables</option>
            <option>Dairy</option>
          </select>

          <input
            type="text"
            placeholder="Search for items..."
            className="flex-1 h-11 px-4 outline-none text-sm"
          />

          <button className="px-4 text-gray-500">
            🔍
          </button>
        </div>

        {/* Right Icons */}
        <ul className="flex items-center gap-6 ml-auto">
          
          {/* Compare */}
          <li className="relative flex flex-col items-center text-sm text-gray-600">
            <img src="/Icon/icon-compare.svg" className="h-6" />
            <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-1.5 rounded-full">
              3
            </span>
            <a href="#">Compare</a>
          </li>

          {/* Wishlist */}
          <li className="relative flex flex-col items-center text-sm text-gray-600">
            <img src="/Icon/icon-heart.svg" className="h-6" />
            <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-1.5 rounded-full">
              6
            </span>
            <a href="#">Wishlist</a>
          </li>

          {/* Cart */}
          <li className="relative flex flex-col items-center text-sm text-gray-600">
            <img src="/Icon/icon-cart.svg" className="h-6" />
            <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-1.5 rounded-full">
              2
            </span>
            <a href="#">Cart</a>
          </li>

          {/* Account */}
          <li className="flex flex-col items-center text-sm text-gray-600">
            <img src="/Icon/icon-user.svg" className="h-6" />
            <a href="#">Account</a>
          </li>
        </ul>

      </div>
    </header>
    <Navbar/>
    </>
    
  );
}

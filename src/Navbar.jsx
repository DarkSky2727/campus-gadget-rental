import React from 'react';

function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Section */}
          <div className="flex-shrink-0">
            <span className="text-xl font-bold text-blue-600 cursor-pointer">
              Campus<span className="text-gray-800">Rental</span>
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Home</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Gadgets</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Dashboard</a>
          </div>

          {/* Authentication Action Buttons */}
          <div className="flex space-x-4">
            <button className="text-gray-700 hover:text-blue-600 font-medium px-3 py-2">
              Login
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium transition duration-150">
              Register
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
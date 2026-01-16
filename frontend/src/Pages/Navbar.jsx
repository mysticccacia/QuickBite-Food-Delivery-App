import React from 'react'
import { LogoIcon } from '../utils/Icons'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate();
  return (
      <header className="absolute top-0 left-0 w-full z-10 py-4 px-4 sm:px-6 lg:px-8">
      <nav className="container mx-auto flex justify-between items-center">
        <a href="#" className="flex items-center space-x-2 text-white">
          <LogoIcon className="h-8 w-8 text-orange-500" />
          <span className="text-2xl font-bold">FoodDash</span>
        </a>
        <button onClick={()=>navigate("/login")} className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-all duration-300 ease-in-out transform hover:scale-105">
          Sign In
        </button>
      </nav>
    </header>
  )
}

export default Navbar
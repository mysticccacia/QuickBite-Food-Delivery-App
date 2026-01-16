import React from 'react'
import { SearchIcon } from '../utils/Icons'

const Hero = () => {
  return (
    <div>
    <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/1600/900?image=1060')] bg-cover bg-center"></div>
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow-lg">
          Your Favorite Food, Delivered Hot & Fresh
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 drop-shadow-md">
          Craving something delicious? We've got you covered. Order from top local restaurants and get it delivered right to your door.
        </p>
        <div className="relative max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Enter your address or favorite restaurant"
            className="w-full py-4  pl-12 pr-32 rounded-full text-gray-100 shadow-lg focus:outline-none focus:ring-4 focus:ring-orange-500/50 transition-all duration-300"
          />
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-400" />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-500 text-white font-bold py-3 px-6 rounded-full hover:bg-orange-600 transition-all duration-300 transform hover:scale-105">
            Find Food
          </button>
        </div>
      </div>
    </section>


    </div>
  )
}

export default Hero
import React from 'react'
import { FacebookIcon, InstagramIcon, LogoIcon, TwitterIcon } from '../utils/Icons'

const Footer = () => {
  return (
      <footer className="bg-gray-800 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-1">
            <a href="#" className="flex items-center space-x-2 text-white mb-4">
              <LogoIcon className="h-8 w-8 text-orange-500" />
              <span className="text-2xl font-bold">FoodDash</span>
            </a>
            <p className="text-sm text-gray-400">
              The best food delivery experience.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">About</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Press</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">Help</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Support</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors"><TwitterIcon className="h-6 w-6" /></a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors"><FacebookIcon className="h-6 w-6" /></a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors"><InstagramIcon className="h-6 w-6" /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} FoodDash, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
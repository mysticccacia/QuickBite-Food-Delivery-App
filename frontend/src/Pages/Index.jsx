import React from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import Footer from './Footer'

const Index = () => {
  return (
     <div className="flex flex-col min-h-screen font-sans text-gray-800">
      <Navbar />
      <main className="grow">
        <Hero />
      </main>
      <Footer />
    </div>
  )
}

export default Index
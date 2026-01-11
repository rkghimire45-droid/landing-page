import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Footer from './components/Footer/Footer'
import Contact from './components/Contact/Contact'
import Services from './components/Services/Services'
import OurWorks from './components/OurWorks/OurWorks'
import Testimonials from './components/Testimonials/Testimonials'
import Blogs from './components/Blogs/Blogs'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Services/>
      <OurWorks/>
      <Testimonials/>
      <Blogs/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
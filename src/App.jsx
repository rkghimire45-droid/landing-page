import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Footer from './components/Footer/Footer'
import Contact from './components/Contact/Contact'
import Services from './components/Services/Services'
import OurWorks from './components/OurWorks/OurWorks'
import Testimonials from './components/Testimonials/Testimonials'
import Blogs from './components/Blogs/Blogs'

// Home page component with all sections
const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <OurWorks />
      <Testimonials />
      <Blogs />
      <Contact />
    </>
  )
}

// Individual page components
const AboutPage = () => {
  return (
    <div className="page-container">
      <h1 className='h-100'>About section is not built for landing page.</h1>
      {/* Add your about content here */}
    </div>
  )
}

const ServicesPage = () => {
  return (
    <div className="page-container">
      <Services />
    </div>
  )
}

const WorksPage = () => {
  return (
    <div className="page-container">
      <OurWorks />
    </div>
  )
}

const TestimonialsPage = () => {
  return (
    <div className="page-container">
      <Testimonials />
    </div>
  )
}

const BlogsPage = () => {
  return (
    <div className="page-container">
      <Blogs />
    </div>
  )
}

const ContactPage = () => {
  return (
    <div className="page-container">
      <Contact />
    </div>
  )
}

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/works" element={<WorksPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
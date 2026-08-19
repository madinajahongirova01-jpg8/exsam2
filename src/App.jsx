import React from 'react'
import Cart from './components/Cart'
import Hero from './components/Header'
import img1 from "../src/img/Company logo.png"
import img2 from "../src/img/Company logo (1).png"
import img3 from "../src/img/Company logo (2).png"
import img4 from "../src/img/Company logo (3).png"
import img5 from "../src/img/Company logo (4).png"
import img6 from "../src/img/Company logo (5).png"
import Services from './components/Card'
import CaseStudies from './components/CaseStudies'
import Working from './components/Working'
import Team from './components/Team'
import Swaiper from './components/swaiper'
import Contact from './components/Contact'
import Footer from './components/Footer'
const App = () => {
  return (
    <>
    <div>
      <Hero />
      <div className='container m-auto hidden justify-around md:flex'>
        <img src={img1} alt="" />
        <img src={img2} alt="" />
        <img src={img3} alt="" />
        <img src={img4} alt="" />
        <img src={img5} alt="" />
        <img src={img6} alt="" />
      </div>

      <div className=' container m-auto flex gap-12  mt-8 pl-[60px]'>
        <p className='bg-[#B9FF66] w-[160px] text-[33px] font-bold text-center rounded-2xl'>Services</p>
        <p className='w-[600px] text-[20px]'>At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:</p>
      </div>
    </div>
    <Services />
    <CaseStudies />
    <Working />
    <Cart />
    <Team />
    <Swaiper />
    <Contact />
    <Footer />
    </>
  )
}

export default App
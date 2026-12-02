// import React from 'react'
import AiBenfits from "../components/aiBenfits"
import AiTypes from "../components/aiTypes"
import Contact from "../components/contact"
import Herosection from "../components/herosection"
import Navbar from "../components/navbar"
import Footer from "../components/footer"
function Home() {
  return (
    <>
    <Navbar/> 
     <main>
        <Herosection/>
        <AiTypes/>
        <AiBenfits/>
        <Contact/>
    </main> 
    <Footer/>  
    </>
  )
}

export default Home
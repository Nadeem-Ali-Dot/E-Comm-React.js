import React from 'react'
import Header from './Header'
import Footer from './Footer'

function Outlet() {
  return (
    <>
   <Header/>
   <Outlet/>
   <Footer/>
   </>
  )
}

export default Outlet
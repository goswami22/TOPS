import React from 'react'
import Header from '../comm/Header'
import Footer from'../comm/Footer'
import Newsletter from'../comm/Newsletter'
import Multibanner from '../comm/Multibanner'
import Herobanner from '../comm/Herobanner'
import Singleproduct from '../comm/Singleproduct'



function Home() {
  return (
    <div>
      <Header/>
      <Herobanner/>
      <Multibanner/>
      <Singleproduct/>
     


      <Newsletter/>  
      <Footer/>
    </div>
  )
}

export default Home

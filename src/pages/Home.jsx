import React from 'react'
import Hero from '../Components/Hero'
import LatestCollections from '../Components/LatestCollections'
import BestSellers from '../Components/BestSellers'
import OurPolicy from '../Components/OurPolicy'
import Newsletter from '../components/NewsLetter'

const Home = () => {
  return (
    <div>
      <Hero />
      <LatestCollections />
      <BestSellers />
      <OurPolicy />
        <Newsletter />
    </div>
  )
}

export default Home
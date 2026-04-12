import React from 'react'
import DynamicStar from '../components/DynamicStar'

const Home = () => {
  return (
    <main className='w-screen h-screen bg-black'>
        <DynamicStar size={30} glowColor="#FFFFFF" type={3} />
    </main>
  )
}

export default Home
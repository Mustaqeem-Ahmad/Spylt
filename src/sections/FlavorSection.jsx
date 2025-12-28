import React from 'react'
import FlavorTitle from '../components/FlavorTitle'
import FlavorSlider from '../components/FlavorSlider'


const FlavourSection = () => {
  return (
    <section className='flavor-section '>
      <div className='h-full flex lg:flex-row flex-col gap-10 items-center relative'>
        <div className='lg:w-[56%] h-80 flex-none lg:h-full md:mt-20 xl:mt-0'>
          <FlavorTitle/>
        </div>
        <div className='h-full'>
          <FlavorSlider/>
        </div>
      </div>
    </section>
  )
}

export default FlavourSection
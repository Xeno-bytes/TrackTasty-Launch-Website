import { useState } from 'react'
import { Link } from 'react-router-dom';
import './index.css'

import FrontImage from './assets/web-images/tracktasty_frontpage.jpg'

function Front({ id }) {
  const [count, setCount] = useState(0)

  return (
    <div 
      id={id} 
      className='min-h-[85vh] bg-main-bg/98 flex flex-col lg:flex-row items-center px-6 sm:px-10 lg:px-16 xl:px-20 py-8 sm:py-10 lg:py-12 scroll-mt-24'
    >
      {/* Text Content */}
      <div className='w-full lg:w-1/2 lg:pr-10 xl:pr-16'>
        <h1 className='mb-6 sm:mb-8 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight sm:leading-snug lg:leading-normal text-center lg:text-left'>
          AI-Powered <span className='text-primary'>Nutrition Tracking</span> Made Easy
        </h1>

        <h2 className='text-xl sm:text-2xl lg:text-2xl xl:text-3xl mb-8 sm:mb-10 text-[#666] leading-relaxed text-center lg:text-left'>
          Simplify healthy eating with intelligent food recognition, personalized guidance, and body composition forecasting.
        </h2>

        <div className='flex justify-center lg:justify-start mt-4'>
          <Link to="/download">
            <button className='border-2 border-transparent bg-primary px-8 sm:px-10 py-4 rounded-4xl text-xl sm:text-2xl text-white cursor-pointer shadow-primary-border/30 shadow-sm transition-all duration-300 ease-in-out hover:bg-primary/70 hover:shadow-lg hover:-translate-y-1 active:translate-y-0' >
              Download APK
            </button>
          </Link>
        </div>
      </div>
      
      {/* Image */}
      <div className='w-full lg:w-1/2 mt-10 lg:mt-0 lg:pl-8 xl:pl-12 flex justify-center'>
        <img 
          className='w-full max-w-md sm:max-w-lg lg:max-w-xl xl:max-w-2xl border-4 sm:border-5 border-white rounded-3xl sm:rounded-4xl shadow-xl'
          src={FrontImage} 
          alt="TrackTasty App Interface" 
        />
      </div>
    </div>
  )
}

export default Front
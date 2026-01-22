import { useState } from 'react'
import './index.css'

function DownloadFront({ id }) {
  const [count, setCount] = useState(0)

  return (
    <div 
      id={id} 
      className='min-h-screen flex flex-col justify-center items-center bg-main-bg/98 text-center px-4 sm:px-6 md:px-10 lg:px-20 py-8 sm:py-10 md:py-12 lg:py-16 gap-4 sm:gap-5 md:gap-6 scroll-mt-24'
    >
        <h1 className='text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 sm:mb-5 md:mb-6 lg:mb-7 leading-tight sm:leading-snug md:leading-normal'>
            Your <span className='text-primary'>Personal Guide</span> to Understanding Exactly What Your Body Needs.
        </h1>

        <h2 className='text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 md:mb-9 lg:mb-10 px-2 sm:px-4 md:px-0 max-w-4xl leading-relaxed'>
            Download the latest version of the application released 2 months ago.
        </h2>

        <a href="https://htszukb71pz22ac1.public.blob.vercel-storage.com/tracktasty-v.1.1.apk" download="TrackTasty-v.1.1.apk" className='mt-2 sm:mt-4'>
          <button className='border-2 border-transparent bg-primary px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-4xl text-lg sm:text-xl md:text-2xl text-white cursor-pointer shadow-primary-border/30 shadow-sm transition-all duration-300 ease-in-out hover:bg-primary/70 hover:shadow-lg hover:-translate-y-1 active:translate-y-0' >
            Download APK
          </button>
        </a>
    </div>
  )
}

export default DownloadFront